import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { AttendanceService } from '../src/modules/attendance/attendance.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { AttendanceStatus, AttendanceType } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';

describe('AttendanceService', () => {
  let service: AttendanceService;
  let prisma: PrismaService;
  let auditService: AuditService;

  const mockCaller = {
    userId: 'usr-teacher-1',
    schoolId: 'sch-001',
    roles: [RoleType.TEACHER, RoleType.CLASS_TEACHER],
  };

  beforeEach(() => {
    prisma = {
      section: {
        findUnique: vi.fn(),
      },
      teacherProfile: {
        findUnique: vi.fn(),
      },
      attendanceSession: {
        findUnique: vi.fn(),
        create: vi.fn(),
        findMany: vi.fn(),
      },
      studentAttendance: {
        upsert: vi.fn(),
        findMany: vi.fn(),
      },
      studentProfile: {
        findUnique: vi.fn(),
      },
      teacherAttendance: {
        upsert: vi.fn(),
      },
      $transaction: vi.fn(),
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;

    service = new AttendanceService(prisma, auditService);
  });

  describe('createOrGetSession', () => {
    it('should create a new session if one does not exist', async () => {
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        homeroomTeacherId: 'tch-1',
        gradeLevel: { schoolId: 'sch-001' },
      });
      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-1' });
      (prisma.attendanceSession.findUnique as any).mockResolvedValue(null);
      (prisma.attendanceSession.create as any).mockResolvedValue({
        id: 'sess-1',
        sectionId: 'sec-1',
        type: AttendanceType.DAILY_SECTION,
        date: new Date('2026-10-22'),
        studentAttendances: [],
      });

      const res = await service.createOrGetSession(
        {
          sectionId: 'sec-1',
          date: '2026-10-22',
          type: AttendanceType.DAILY_SECTION,
        },
        mockCaller,
      );

      expect(res.id).toBe('sess-1');
      expect(prisma.attendanceSession.create).toHaveBeenCalled();
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'ATTENDANCE.SESSION_CREATED' }),
      );
    });

    it('should return existing session if already created', async () => {
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        homeroomTeacherId: 'tch-1',
        gradeLevel: { schoolId: 'sch-001' },
      });
      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-1' });
      (prisma.attendanceSession.findUnique as any).mockResolvedValue({
        id: 'sess-existing',
        sectionId: 'sec-1',
      });

      const res = await service.createOrGetSession(
        {
          sectionId: 'sec-1',
          date: '2026-10-22',
        },
        mockCaller,
      );

      expect(res.id).toBe('sess-existing');
      expect(prisma.attendanceSession.create).not.toHaveBeenCalled();
    });

    it('should reject if section does not belong to caller school', async () => {
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-foreign',
        gradeLevel: { schoolId: 'sch-other' },
      });

      await expect(
        service.createOrGetSession(
          {
            sectionId: 'sec-foreign',
            date: '2026-10-22',
          },
          mockCaller,
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('submitRecords', () => {
    it('should bulk upsert records and log audit event', async () => {
      (prisma.attendanceSession.findUnique as any).mockResolvedValue({
        id: 'sess-1',
        section: {
          gradeLevel: { schoolId: 'sch-001' },
        },
      });
      (prisma.$transaction as any).mockResolvedValue([
        { id: 'rec-1', status: AttendanceStatus.PRESENT },
        { id: 'rec-2', status: AttendanceStatus.ABSENT },
      ]);

      const res = await service.submitRecords(
        'sess-1',
        {
          records: [
            { studentId: 'stu-1', status: AttendanceStatus.PRESENT },
            { studentId: 'stu-2', status: AttendanceStatus.ABSENT, remarks: 'Illness' },
          ],
        },
        mockCaller,
      );

      expect(res.count).toBe(2);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'ATTENDANCE.RECORDS_SUBMITTED' }),
      );
    });
  });

  describe('getStudentSummary', () => {
    it('should compute attendance percentage and return breakdown', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-1',
        user: { schoolId: 'sch-001' },
      });
      (prisma.studentAttendance.findMany as any).mockResolvedValue([
        {
          id: 'rec-1',
          status: AttendanceStatus.PRESENT,
          arrivalMinutesLate: 0,
          attendanceSession: { date: new Date('2026-10-01'), type: AttendanceType.DAILY_SECTION },
        },
        {
          id: 'rec-2',
          status: AttendanceStatus.PRESENT,
          arrivalMinutesLate: 0,
          attendanceSession: { date: new Date('2026-10-02'), type: AttendanceType.DAILY_SECTION },
        },
        {
          id: 'rec-3',
          status: AttendanceStatus.LATE,
          arrivalMinutesLate: 15,
          attendanceSession: { date: new Date('2026-10-03'), type: AttendanceType.DAILY_SECTION },
        },
        {
          id: 'rec-4',
          status: AttendanceStatus.ABSENT,
          arrivalMinutesLate: 0,
          attendanceSession: { date: new Date('2026-10-04'), type: AttendanceType.DAILY_SECTION },
        },
      ]);

      const summary = await service.getStudentSummary('stu-1', 10, 2026, mockCaller);

      expect(summary.statistics.totalSessions).toBe(4);
      expect(summary.statistics.presentCount).toBe(2);
      expect(summary.statistics.lateCount).toBe(1);
      expect(summary.statistics.absentCount).toBe(1);
      // (2 present + 1 late) / 4 = 75.0%
      expect(summary.statistics.attendanceRate).toBe(75.0);
    });
  });
});
