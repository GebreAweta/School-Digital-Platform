import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { TimetableService } from '../src/modules/timetable/timetable.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { DayOfWeek } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';

describe('TimetableService', () => {
  let service: TimetableService;
  let prisma: PrismaService;
  let auditService: AuditService;

  const mockCaller = {
    userId: 'usr-admin-1',
    schoolId: 'sch-001',
    roles: [RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR],
  };

  beforeEach(() => {
    prisma = {
      periodSlot: {
        findUnique: vi.fn(),
        create: vi.fn(),
        findMany: vi.fn(),
      },
      campus: {
        findUnique: vi.fn(),
      },
      room: {
        findUnique: vi.fn(),
        create: vi.fn(),
        findMany: vi.fn(),
      },
      section: {
        findUnique: vi.fn(),
      },
      subject: {
        findUnique: vi.fn(),
      },
      teacherProfile: {
        findUnique: vi.fn(),
      },
      timetableEntry: {
        findFirst: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        delete: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;

    service = new TimetableService(prisma, auditService);
  });

  describe('createPeriodSlot', () => {
    it('should create a new period slot for the school', async () => {
      (prisma.periodSlot.findUnique as any).mockResolvedValue(null);
      (prisma.periodSlot.create as any).mockResolvedValue({
        id: 'slot-1',
        schoolId: 'sch-001',
        periodNumber: 1,
        startTime: '08:30',
        endTime: '09:15',
        isBreak: false,
      });

      const res = await service.createPeriodSlot(
        { periodNumber: 1, startTime: '08:30', endTime: '09:15' },
        mockCaller,
      );

      expect(res.id).toBe('slot-1');
      expect(prisma.periodSlot.create).toHaveBeenCalled();
    });

    it('should throw ConflictException if period number already configured', async () => {
      (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'existing' });

      await expect(
        service.createPeriodSlot(
          { periodNumber: 1, startTime: '08:30', endTime: '09:15' },
          mockCaller,
        ),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('createRoom', () => {
    it('should create a room in the specified campus', async () => {
      (prisma.campus.findUnique as any).mockResolvedValue({ id: 'camp-1', schoolId: 'sch-001' });
      (prisma.room.findUnique as any).mockResolvedValue(null);
      (prisma.room.create as any).mockResolvedValue({
        id: 'room-1',
        campusId: 'camp-1',
        roomNumber: 'Hall-101',
        capacity: 50,
      });

      const res = await service.createRoom(
        { campusId: 'camp-1', roomNumber: 'Hall-101', capacity: 50 },
        mockCaller,
      );

      expect(res.id).toBe('room-1');
      expect(prisma.room.create).toHaveBeenCalled();
    });
  });

  describe('createEntry', () => {
    it('should successfully schedule an entry when no collisions exist', async () => {
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        name: 'Section A',
        gradeLevel: { schoolId: 'sch-001' },
      });
      (prisma.subject.findUnique as any).mockResolvedValue({ id: 'subj-1', name: 'Physics' });
      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-1', user: {} });
      (prisma.room.findUnique as any).mockResolvedValue({ id: 'room-1', roomNumber: '101' });
      (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'slot-1', periodNumber: 2 });

      // No collisions
      (prisma.timetableEntry.findFirst as any).mockResolvedValue(null);

      (prisma.timetableEntry.create as any).mockResolvedValue({
        id: 'entry-1',
        sectionId: 'sec-1',
        subjectId: 'subj-1',
        teacherId: 'tch-1',
        roomId: 'room-1',
        periodSlotId: 'slot-1',
        dayOfWeek: DayOfWeek.MONDAY,
      });

      const entry = await service.createEntry(
        {
          sectionId: 'sec-1',
          subjectId: 'subj-1',
          teacherId: 'tch-1',
          roomId: 'room-1',
          periodSlotId: 'slot-1',
          dayOfWeek: DayOfWeek.MONDAY,
        },
        mockCaller,
      );

      expect(entry.id).toBe('entry-1');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'TIMETABLE.ENTRY_CREATED' }),
      );
    });

    it('should detect teacher collision and reject with TIMETABLE_TEACHER_COLLISION', async () => {
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        name: 'Section A',
        gradeLevel: { schoolId: 'sch-001' },
      });
      (prisma.subject.findUnique as any).mockResolvedValue({ id: 'subj-1' });
      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'tch-1', user: {} });
      (prisma.room.findUnique as any).mockResolvedValue({ id: 'room-1', roomNumber: '101' });
      (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'slot-1', periodNumber: 2 });

      // Teacher conflict
      (prisma.timetableEntry.findFirst as any).mockResolvedValueOnce({
        id: 'existing-entry',
        section: { name: 'Section B' },
      });

      await expect(
        service.createEntry(
          {
            sectionId: 'sec-1',
            subjectId: 'subj-1',
            teacherId: 'tch-1',
            roomId: 'room-1',
            periodSlotId: 'slot-1',
            dayOfWeek: DayOfWeek.MONDAY,
          },
          mockCaller,
        ),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('deleteEntry', () => {
    it('should delete existing entry and record audit log', async () => {
      (prisma.timetableEntry.findUnique as any).mockResolvedValue({
        id: 'entry-del',
        section: { gradeLevel: { schoolId: 'sch-001' } },
      });
      (prisma.timetableEntry.delete as any).mockResolvedValue({ id: 'entry-del' });

      const res = await service.deleteEntry('entry-del', mockCaller);
      expect(res.success).toBe(true);
      expect(prisma.timetableEntry.delete).toHaveBeenCalledWith({ where: { id: 'entry-del' } });
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'TIMETABLE.ENTRY_DELETED' }),
      );
    });
  });
});
