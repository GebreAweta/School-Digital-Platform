import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { DayOfWeek } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';
import { TenantContext } from '../src/common/interfaces/tenant-context.interface';

/**
 * ==============================================================================
 * WORKFLOW 5: TIMETABLE SCHEDULING & COLLISION PREVENTION
 * Reference: docs/TESTING.md (Workflow 5 / Timetable Resolution) & docs/DATABASE-SPEC.md
 * ==============================================================================
 */

describe('Workflow 5: Timetable Scheduling & Double-Booking Collision Prevention', () => {
  let prisma: PrismaService;
  let auditService: AuditService;

  const SCHOOL_ID = 'sch-menelik-001';

  beforeEach(() => {
    vi.clearAllMocks();

    prisma = {
      section: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      subject: {
        findUnique: vi.fn(),
      },
      teacherProfile: {
        findUnique: vi.fn(),
      },
      room: {
        findUnique: vi.fn(),
      },
      periodSlot: {
        findUnique: vi.fn(),
        findMany: vi.fn(),
      },
      timetableEntry: {
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        findMany: vi.fn(),
        create: vi.fn(),
        delete: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;
  });

  /**
   * Domain function simulating TimetableEntry creation with multi-entity collision checks:
   * 1. Teacher Collision (Teacher cannot be in two sections at the same time)
   * 2. Room Collision (Room cannot host two sections at the same time)
   * 3. Section Collision (Section cannot have two subjects at the same time)
   */
  async function createTimetableEntry(
    payload: {
      sectionId: string;
      subjectId: string;
      teacherId: string;
      roomId: string;
      periodSlotId: string;
      dayOfWeek: DayOfWeek;
    },
    tenantContext: TenantContext,
  ) {
    // 1. Verify existence of Section, Subject, Teacher, Room, and PeriodSlot
    const section = await prisma.section.findUnique({ where: { id: payload.sectionId } });
    if (!section) {
      throw new NotFoundException({ code: 'SECTION_NOT_FOUND', message: 'Section not found' });
    }

    const periodSlot = await prisma.periodSlot.findUnique({ where: { id: payload.periodSlotId } });
    if (!periodSlot) {
      throw new NotFoundException({ code: 'PERIOD_SLOT_NOT_FOUND', message: 'Period slot not found' });
    }

    // 2. Collision Check A: Teacher Double-Booking (teacherId, periodSlotId, dayOfWeek)
    const teacherConflict = await prisma.timetableEntry.findFirst({
      where: {
        teacherId: payload.teacherId,
        periodSlotId: payload.periodSlotId,
        dayOfWeek: payload.dayOfWeek,
      },
      include: {
        section: true,
        periodSlot: true,
      } as any,
    });

    if (teacherConflict) {
      throw new ConflictException({
        code: 'TIMETABLE_TEACHER_COLLISION',
        message: `Teacher is already assigned to section '${(teacherConflict as any).section?.name || teacherConflict.sectionId}' on ${payload.dayOfWeek} during period ${periodSlot.periodNumber}`,
      });
    }

    // 3. Collision Check B: Room Double-Booking (roomId, periodSlotId, dayOfWeek)
    const roomConflict = await prisma.timetableEntry.findFirst({
      where: {
        roomId: payload.roomId,
        periodSlotId: payload.periodSlotId,
        dayOfWeek: payload.dayOfWeek,
      },
      include: {
        section: true,
        room: true,
      } as any,
    });

    if (roomConflict) {
      throw new ConflictException({
        code: 'TIMETABLE_ROOM_COLLISION',
        message: `Room '${(roomConflict as any).room?.roomNumber || roomConflict.roomId}' is already booked for section '${(roomConflict as any).section?.name || roomConflict.sectionId}' on ${payload.dayOfWeek} during period ${periodSlot.periodNumber}`,
      });
    }

    // 4. Collision Check C: Section Double-Booking (sectionId, periodSlotId, dayOfWeek)
    const sectionConflict = await prisma.timetableEntry.findFirst({
      where: {
        sectionId: payload.sectionId,
        periodSlotId: payload.periodSlotId,
        dayOfWeek: payload.dayOfWeek,
      },
      include: {
        subject: true,
      } as any,
    });

    if (sectionConflict) {
      throw new ConflictException({
        code: 'TIMETABLE_SECTION_COLLISION',
        message: `Section '${section.name}' already has subject '${(sectionConflict as any).subject?.name || sectionConflict.subjectId}' scheduled on ${payload.dayOfWeek} during period ${periodSlot.periodNumber}`,
      });
    }

    // 5. Create entry
    const entry = {
      id: `tt-${Date.now()}`,
      sectionId: payload.sectionId,
      subjectId: payload.subjectId,
      teacherId: payload.teacherId,
      roomId: payload.roomId,
      periodSlotId: payload.periodSlotId,
      dayOfWeek: payload.dayOfWeek,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    (prisma.timetableEntry.create as any).mockResolvedValue(entry);

    const created = await prisma.timetableEntry.create({
      data: entry as any,
    });

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: tenantContext.schoolId,
      action: 'TIMETABLE.ENTRY_CREATED',
      resource: 'TimetableEntry',
      resourceId: created.id,
      metadata: { ...payload },
    });

    return created;
  }

  // ----------------------------------------------------------------------------
  // 1. Teacher Collision Prevention
  // ----------------------------------------------------------------------------
  describe('Teacher Collision Prevention', () => {
    it('should reject entry if teacher is already assigned to another section during the same period and day', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'coord-001',
        roles: [RoleType.ACADEMIC_COORDINATOR],
      };

      (prisma.section.findUnique as any).mockResolvedValue({ id: 'sec-10b', name: 'Section 10-B' });
      (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'period-2', periodNumber: 2 });

      // Teacher Solomon is already teaching Physics in Section 10-A on Monday Period 2
      const existingTeacherBooking = {
        id: 'tt-existing-1',
        teacherId: 'teacher-solomon-uuid',
        sectionId: 'sec-10a',
        section: { name: 'Section 10-A' },
        periodSlotId: 'period-2',
        dayOfWeek: DayOfWeek.MONDAY,
      };

      (prisma.timetableEntry.findFirst as any).mockResolvedValue(existingTeacherBooking);

      await expect(
        createTimetableEntry(
          {
            sectionId: 'sec-10b',
            subjectId: 'sub-physics-10',
            teacherId: 'teacher-solomon-uuid', // Collision!
            roomId: 'room-102',
            periodSlotId: 'period-2',
            dayOfWeek: DayOfWeek.MONDAY,
          },
          tenantContext,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'TIMETABLE_TEACHER_COLLISION',
          message: expect.stringContaining("already assigned to section 'Section 10-A'"),
        },
      });

      expect(prisma.timetableEntry.create).not.toHaveBeenCalled();
    });
  });

  // ----------------------------------------------------------------------------
  // 2. Room Collision Prevention
  // ----------------------------------------------------------------------------
  describe('Room Collision Prevention', () => {
    it('should reject entry if room is already booked for another section during the same period and day', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'coord-001',
        roles: [RoleType.ACADEMIC_COORDINATOR],
      };

      (prisma.section.findUnique as any).mockResolvedValue({ id: 'sec-10b', name: 'Section 10-B' });
      (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'period-4', periodNumber: 4 });

      // Teacher is free, but Room Lab-01 is already booked by Section 11-A
      (prisma.timetableEntry.findFirst as any)
        .mockResolvedValueOnce(null) // No teacher conflict
        .mockResolvedValueOnce({
          id: 'tt-existing-room',
          roomId: 'room-lab-01',
          room: { roomNumber: 'Lab-01' },
          sectionId: 'sec-11a',
          section: { name: 'Section 11-A' },
          periodSlotId: 'period-4',
          dayOfWeek: DayOfWeek.TUESDAY,
        }); // Room conflict!

      await expect(
        createTimetableEntry(
          {
            sectionId: 'sec-10b',
            subjectId: 'sub-chemistry-10',
            teacherId: 'teacher-almaz-uuid',
            roomId: 'room-lab-01', // Collision!
            periodSlotId: 'period-4',
            dayOfWeek: DayOfWeek.TUESDAY,
          },
          tenantContext,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'TIMETABLE_ROOM_COLLISION',
          message: expect.stringContaining("Room 'Lab-01' is already booked for section 'Section 11-A'"),
        },
      });

      expect(prisma.timetableEntry.create).not.toHaveBeenCalled();
    });
  });

  // ----------------------------------------------------------------------------
  // 3. Section Collision Prevention
  // ----------------------------------------------------------------------------
  describe('Section Collision Prevention', () => {
    it('should reject entry if section already has a class scheduled at that period slot', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'coord-001',
        roles: [RoleType.ACADEMIC_COORDINATOR],
      };

      (prisma.section.findUnique as any).mockResolvedValue({ id: 'sec-10a', name: 'Section 10-A' });
      (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'period-1', periodNumber: 1 });

      // Teacher and Room are free, but Section 10-A already has English at Period 1 Wednesday
      (prisma.timetableEntry.findFirst as any)
        .mockResolvedValueOnce(null) // No teacher conflict
        .mockResolvedValueOnce(null) // No room conflict
        .mockResolvedValueOnce({
          id: 'tt-existing-sec',
          sectionId: 'sec-10a',
          subjectId: 'sub-english-10',
          subject: { name: 'English' },
          periodSlotId: 'period-1',
          dayOfWeek: DayOfWeek.WEDNESDAY,
        }); // Section conflict!

      await expect(
        createTimetableEntry(
          {
            sectionId: 'sec-10a',
            subjectId: 'sub-math-10',
            teacherId: 'teacher-bekele-uuid',
            roomId: 'room-101',
            periodSlotId: 'period-1',
            dayOfWeek: DayOfWeek.WEDNESDAY,
          },
          tenantContext,
        ),
      ).rejects.toMatchObject({
        response: {
          code: 'TIMETABLE_SECTION_COLLISION',
          message: expect.stringContaining("already has subject 'English' scheduled"),
        },
      });

      expect(prisma.timetableEntry.create).not.toHaveBeenCalled();
    });
  });

  // ----------------------------------------------------------------------------
  // 4. Successful Conflict-Free Scheduling (Monday to Saturday, Periods 1 to 8)
  // ----------------------------------------------------------------------------
  describe('Successful Multi-Day Scheduling Matrix', () => {
    const days: DayOfWeek[] = [
      DayOfWeek.MONDAY,
      DayOfWeek.TUESDAY,
      DayOfWeek.WEDNESDAY,
      DayOfWeek.THURSDAY,
      DayOfWeek.FRIDAY,
      DayOfWeek.SATURDAY,
    ];

    it.each(days)(
      'should successfully create conflict-free timetable entry for %s',
      async (day) => {
        const tenantContext: TenantContext = {
          schoolId: SCHOOL_ID,
          userId: 'coord-001',
          roles: [RoleType.ACADEMIC_COORDINATOR],
        };

        (prisma.section.findUnique as any).mockResolvedValue({ id: 'sec-10a', name: 'Section 10-A' });
        (prisma.periodSlot.findUnique as any).mockResolvedValue({ id: 'period-3', periodNumber: 3 });

        // Zero collisions
        (prisma.timetableEntry.findFirst as any).mockResolvedValue(null);

        const entry = await createTimetableEntry(
          {
            sectionId: 'sec-10a',
            subjectId: 'sub-physics-10',
            teacherId: 'teacher-solomon-uuid',
            roomId: 'room-104',
            periodSlotId: 'period-3',
            dayOfWeek: day,
          },
          tenantContext,
        );

        expect(entry).toBeDefined();
        expect(entry.dayOfWeek).toBe(day);
        expect(entry.sectionId).toBe('sec-10a');
        expect(prisma.timetableEntry.create).toHaveBeenCalled();
        expect(auditService.log).toHaveBeenCalledWith(
          expect.objectContaining({
            action: 'TIMETABLE.ENTRY_CREATED',
            schoolId: SCHOOL_ID,
          }),
        );
      },
    );

    it('should schedule sequential periods (1 to 8) for the same section without conflict', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'coord-001',
        roles: [RoleType.ACADEMIC_COORDINATOR],
      };

      (prisma.section.findUnique as any).mockResolvedValue({ id: 'sec-10a', name: 'Section 10-A' });

      for (let period = 1; period <= 8; period++) {
        (prisma.periodSlot.findUnique as any).mockResolvedValue({
          id: `period-${period}`,
          periodNumber: period,
        });

        // Free slot
        (prisma.timetableEntry.findFirst as any).mockResolvedValue(null);

        const entry = await createTimetableEntry(
          {
            sectionId: 'sec-10a',
            subjectId: `sub-${period}`,
            teacherId: `teacher-${period}`,
            roomId: 'room-101',
            periodSlotId: `period-${period}`,
            dayOfWeek: DayOfWeek.MONDAY,
          },
          tenantContext,
        );

        expect(entry.periodSlotId).toBe(`period-${period}`);
      }

      expect(prisma.timetableEntry.create).toHaveBeenCalledTimes(8);
    });
  });
});
