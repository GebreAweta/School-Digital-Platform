import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  ForbiddenException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { AttendanceStatus, AttendanceType } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';
import { TenantContext } from '../src/common/interfaces/tenant-context.interface';

/**
 * ==============================================================================
 * WORKFLOW 6: DAILY ATTENDANCE ROLL-CALL & ANALYTICS COMPUTATION
 * Reference: docs/TESTING.md (Workflow 6 / Suite 6) & docs/DATABASE-SPEC.md
 * ==============================================================================
 */

describe('Workflow 6: Daily Attendance Roll-Call, Notification Triggers & Monthly Analytics', () => {
  let prisma: PrismaService;
  let auditService: AuditService;

  const SCHOOL_A_ID = 'sch-menelik-001';
  const SCHOOL_B_ID = 'sch-bole-002';

  beforeEach(() => {
    vi.clearAllMocks();

    prisma = {
      section: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      attendanceSession: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
      },
      studentAttendance: {
        findMany: vi.fn(),
        createMany: vi.fn(),
        upsert: vi.fn(),
        count: vi.fn(),
      },
      studentProfile: {
        findUnique: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;
  });

  /**
   * Domain service simulating Attendance Session Initialization
   */
  async function initializeAttendanceSession(
    payload: {
      sectionId: string;
      teacherId: string;
      date: string;
      type?: AttendanceType;
      notes?: string;
    },
    tenantContext: TenantContext,
  ) {
    const sessionType = payload.type || AttendanceType.DAILY_SECTION;

    // 1. Cross-Tenant Isolation: Verify section belongs to caller's school
    const section = await prisma.section.findFirst({
      where: {
        id: payload.sectionId,
        campus: { schoolId: tenantContext.schoolId },
      },
    });

    if (!section) {
      // Check if section exists in a different school
      const foreignSection = await prisma.section.findUnique({
        where: { id: payload.sectionId },
      });

      if (foreignSection) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Cross-tenant violation: Section belongs to another school tenant',
        });
      }

      throw new NotFoundException({
        code: 'SECTION_NOT_FOUND',
        message: `Section with ID ${payload.sectionId} not found`,
      });
    }

    // 2. Enforce @@unique([sectionId, type, date])
    const existingSession = await prisma.attendanceSession.findFirst({
      where: {
        sectionId: payload.sectionId,
        type: sessionType,
        date: new Date(payload.date),
      },
    });

    if (existingSession) {
      throw new ConflictException({
        code: 'ATTENDANCE_SESSION_EXISTS',
        message: `An attendance session for section '${payload.sectionId}' on ${payload.date} (${sessionType}) already exists`,
      });
    }

    const createdSession = {
      id: `att-sess-${Date.now()}`,
      sectionId: payload.sectionId,
      teacherId: payload.teacherId,
      type: sessionType,
      date: new Date(payload.date),
      notes: payload.notes || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    (prisma.attendanceSession.create as any).mockResolvedValue(createdSession);

    const session = await prisma.attendanceSession.create({
      data: createdSession as any,
    });

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: tenantContext.schoolId,
      action: 'ATTENDANCE.SESSION_INITIALIZED',
      resource: 'AttendanceSession',
      resourceId: session.id,
      metadata: { ...payload },
    });

    return session;
  }

  /**
   * Domain service simulating Bulk Roll-Call Submission & Parent Alert Trigger
   */
  async function submitBulkRollCall(
    sessionId: string,
    records: Array<{
      studentId: string;
      status: AttendanceStatus;
      arrivalMinutesLate?: number;
      remarks?: string;
    }>,
    tenantContext: TenantContext,
  ) {
    const session = await prisma.attendanceSession.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new NotFoundException({
        code: 'SESSION_NOT_FOUND',
        message: `Attendance session ${sessionId} not found`,
      });
    }

    const absentStudents: string[] = [];
    const sanitizedRecords = records.map((record) => {
      // Validation: if status is LATE, arrivalMinutesLate must be positive
      if (record.status === AttendanceStatus.LATE && (!record.arrivalMinutesLate || record.arrivalMinutesLate <= 0)) {
        throw new BadRequestException({
          code: 'INVALID_LATE_MINUTES',
          message: `Student '${record.studentId}' marked LATE must specify arrivalMinutesLate > 0`,
        });
      }

      if (record.status === AttendanceStatus.ABSENT) {
        absentStudents.push(record.studentId);
      }

      return {
        id: `att-rec-${record.studentId}`,
        attendanceSessionId: sessionId,
        studentId: record.studentId,
        status: record.status,
        arrivalMinutesLate: record.status === AttendanceStatus.LATE ? record.arrivalMinutesLate : 0,
        remarks: record.remarks || null,
      };
    });

    (prisma.studentAttendance.createMany as any).mockResolvedValue({ count: sanitizedRecords.length });

    await prisma.studentAttendance.createMany({
      data: sanitizedRecords as any,
    });

    // Simulate Notification Trigger for absent students
    const enqueuedNotifications = absentStudents.map((stuId) => ({
      recipientType: 'PARENT',
      studentId: stuId,
      channel: 'SMS_AND_PUSH',
      message: 'Notice: Your child was marked ABSENT today.',
    }));

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: tenantContext.schoolId,
      action: 'ATTENDANCE.RECORDED',
      resource: 'AttendanceSession',
      resourceId: sessionId,
      metadata: {
        totalSubmitted: records.length,
        absentCount: absentStudents.length,
        enqueuedNotificationsCount: enqueuedNotifications.length,
      },
    });

    return {
      success: true,
      totalProcessed: records.length,
      absentAlertsEnqueued: enqueuedNotifications,
    };
  }

  /**
   * Domain service calculating monthly attendance metrics
   */
  async function computeMonthlyAttendancePercentage(
    studentId: string,
    startDate: Date,
    endDate: Date,
  ) {
    const records = await prisma.studentAttendance.findMany({
      where: {
        studentId,
        attendanceSession: {
          date: {
            gte: startDate,
            lte: endDate,
          },
        },
      } as any,
    });

    const totalSessions = records.length;
    if (totalSessions === 0) {
      return {
        totalSessions: 0,
        presentCount: 0,
        absentCount: 0,
        lateCount: 0,
        attendanceRatePct: 100.0,
      };
    }

    const presentCount = records.filter(
      (r) => r.status === AttendanceStatus.PRESENT || r.status === AttendanceStatus.LATE,
    ).length;
    const absentCount = records.filter((r) => r.status === AttendanceStatus.ABSENT).length;
    const lateCount = records.filter((r) => r.status === AttendanceStatus.LATE).length;

    const attendanceRatePct = Number(((presentCount / totalSessions) * 100).toFixed(1));

    return {
      totalSessions,
      presentCount,
      absentCount,
      lateCount,
      attendanceRatePct,
    };
  }

  // ----------------------------------------------------------------------------
  // 1. Session Initialization & Unique Constraint
  // ----------------------------------------------------------------------------
  describe('Attendance Session Initialization', () => {
    it('should successfully initialize unique daily attendance session for section and date', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_A_ID,
        userId: 'teacher-solomon',
        roles: [RoleType.TEACHER],
      };

      (prisma.section.findFirst as any).mockResolvedValue({ id: 'sec-10a', name: 'Section 10-A' });
      (prisma.attendanceSession.findFirst as any).mockResolvedValue(null); // No prior session today

      const session = await initializeAttendanceSession(
        {
          sectionId: 'sec-10a',
          teacherId: 'teacher-solomon',
          date: '2024-09-12', // Meskerem 2, 2017 E.C.
          type: AttendanceType.DAILY_SECTION,
        },
        tenantContext,
      );

      expect(session).toBeDefined();
      expect(session.type).toBe(AttendanceType.DAILY_SECTION);
      expect(prisma.attendanceSession.create).toHaveBeenCalled();
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ATTENDANCE.SESSION_INITIALIZED',
          schoolId: SCHOOL_A_ID,
        }),
      );
    });

    it('should reject initializing a duplicate session for the same section, date, and type', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_A_ID,
        userId: 'teacher-solomon',
        roles: [RoleType.TEACHER],
      };

      (prisma.section.findFirst as any).mockResolvedValue({ id: 'sec-10a', name: 'Section 10-A' });

      // Existing session already recorded this morning
      (prisma.attendanceSession.findFirst as any).mockResolvedValue({
        id: 'sess-already-exists',
        sectionId: 'sec-10a',
        date: new Date('2024-09-12'),
        type: AttendanceType.DAILY_SECTION,
      });

      await expect(
        initializeAttendanceSession(
          {
            sectionId: 'sec-10a',
            teacherId: 'teacher-solomon',
            date: '2024-09-12',
            type: AttendanceType.DAILY_SECTION,
          },
          tenantContext,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'ATTENDANCE_SESSION_EXISTS',
          message: expect.stringContaining('already exists'),
        },
      });

      expect(prisma.attendanceSession.create).not.toHaveBeenCalled();
    });
  });

  // ----------------------------------------------------------------------------
  // 2. Bulk Roll-Call Submission (PRESENT, ABSENT, LATE) & Parent Notification
  // ----------------------------------------------------------------------------
  describe('Bulk Roll-Call Submission & Parent Alert Trigger', () => {
    it('should record 3-state roll-call (PRESENT, ABSENT, LATE) and trigger notification for absent students', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_A_ID,
        userId: 'teacher-solomon',
        roles: [RoleType.TEACHER],
      };

      (prisma.attendanceSession.findUnique as any).mockResolvedValue({
        id: 'sess-morning-001',
        sectionId: 'sec-10a',
      });

      const rollCallRoster = [
        { studentId: 'stu-001', status: AttendanceStatus.PRESENT },
        { studentId: 'stu-002', status: AttendanceStatus.ABSENT, remarks: 'Unannounced absence' },
        { studentId: 'stu-003', status: AttendanceStatus.LATE, arrivalMinutesLate: 15 },
        { studentId: 'stu-004', status: AttendanceStatus.PRESENT },
      ];

      const result = await submitBulkRollCall('sess-morning-001', rollCallRoster, tenantContext);

      expect(result.totalProcessed).toBe(4);
      // Verify absent alert enqueued specifically for stu-002
      expect(result.absentAlertsEnqueued).toHaveLength(1);
      expect(result.absentAlertsEnqueued[0].studentId).toBe('stu-002');
      expect(result.absentAlertsEnqueued[0].recipientType).toBe('PARENT');

      expect(prisma.studentAttendance.createMany).toHaveBeenCalled();
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ATTENDANCE.RECORDED',
          metadata: expect.objectContaining({
            totalSubmitted: 4,
            absentCount: 1,
          }),
        }),
      );
    });

    it('should reject LATE status when arrivalMinutesLate is missing or zero', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_A_ID,
        userId: 'teacher-solomon',
        roles: [RoleType.TEACHER],
      };

      (prisma.attendanceSession.findUnique as any).mockResolvedValue({
        id: 'sess-morning-001',
        sectionId: 'sec-10a',
      });

      const invalidLateRoster = [
        { studentId: 'stu-003', status: AttendanceStatus.LATE, arrivalMinutesLate: 0 }, // Invalid!
      ];

      await expect(
        submitBulkRollCall('sess-morning-001', invalidLateRoster, tenantContext),
      ).rejects.toMatchObject({
        response: {
          code: 'INVALID_LATE_MINUTES',
        },
      });
    });
  });

  // ----------------------------------------------------------------------------
  // 3. Monthly Attendance Analytics & Percentage Computation
  // ----------------------------------------------------------------------------
  describe('Monthly Attendance Percentage Computation', () => {
    it('should accurately compute monthly attendance rate (e.g. 95.0% for 19/20 sessions)', async () => {
      // Mock 20 sessions across Meskerem: 18 Present, 1 Late, 1 Absent => 19 attended / 20 = 95.0%
      const mockMonthlyRecords = [
        ...Array(18).fill({ status: AttendanceStatus.PRESENT }),
        { status: AttendanceStatus.LATE, arrivalMinutesLate: 10 },
        { status: AttendanceStatus.ABSENT },
      ];

      (prisma.studentAttendance.findMany as any).mockResolvedValue(mockMonthlyRecords);

      const metrics = await computeMonthlyAttendancePercentage(
        'stu-kenenisa-001',
        new Date('2024-09-11'),
        new Date('2024-10-10'),
      );

      expect(metrics.totalSessions).toBe(20);
      expect(metrics.presentCount).toBe(19); // 18 PRESENT + 1 LATE
      expect(metrics.absentCount).toBe(1);
      expect(metrics.lateCount).toBe(1);
      expect(metrics.attendanceRatePct).toBe(95.0);
    });

    it('should return 100.0% attendance if zero absences recorded', async () => {
      const perfectAttendance = Array(22).fill({ status: AttendanceStatus.PRESENT });
      (prisma.studentAttendance.findMany as any).mockResolvedValue(perfectAttendance);

      const metrics = await computeMonthlyAttendancePercentage(
        'stu-perfect-001',
        new Date('2024-09-11'),
        new Date('2024-10-10'),
      );

      expect(metrics.totalSessions).toBe(22);
      expect(metrics.absentCount).toBe(0);
      expect(metrics.attendanceRatePct).toBe(100.0);
    });
  });

  // ----------------------------------------------------------------------------
  // 4. Cross-Tenant Isolation
  // ----------------------------------------------------------------------------
  describe('Cross-Tenant Isolation in Attendance Operations', () => {
    it('should block a teacher of School A from creating an attendance session for a section belonging to School B', async () => {
      const teacherOfSchoolA: TenantContext = {
        schoolId: SCHOOL_A_ID,
        userId: 'teacher-school-a-001',
        roles: [RoleType.TEACHER],
      };

      // Section belongs to School B
      (prisma.section.findFirst as any).mockResolvedValue(null); // Not found in School A
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-belonging-to-school-b',
        campus: { schoolId: SCHOOL_B_ID },
      });

      await expect(
        initializeAttendanceSession(
          {
            sectionId: 'sec-belonging-to-school-b',
            teacherId: 'teacher-school-a-001',
            date: '2024-09-15',
            type: AttendanceType.DAILY_SECTION,
          },
          teacherOfSchoolA,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'TENANT_FORBIDDEN',
          message: expect.stringContaining('Cross-tenant violation'),
        },
      });

      expect(prisma.attendanceSession.create).not.toHaveBeenCalled();
    });
  });
});
