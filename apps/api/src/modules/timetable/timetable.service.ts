import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { DayOfWeek } from '@edunexus/database';
import {
  CreateTimetableEntryDto,
  CreatePeriodSlotDto,
  CreateRoomDto,
} from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class TimetableService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Creates a PeriodSlot for the current school schedule.
   */
  async createPeriodSlot(dto: CreatePeriodSlotDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const existing = await this.prisma.periodSlot.findUnique({
      where: {
        schoolId_periodNumber: {
          schoolId: schoolId!,
          periodNumber: dto.periodNumber,
        },
      },
    });

    if (existing) {
      throw new ConflictException({
        code: 'PERIOD_SLOT_EXISTS',
        message: `Period ${dto.periodNumber} already configured for this school`,
      });
    }

    return this.prisma.periodSlot.create({
      data: {
        schoolId: schoolId!,
        periodNumber: dto.periodNumber,
        startTime: dto.startTime,
        endTime: dto.endTime,
        isBreak: dto.isBreak || false,
      },
    });
  }

  /**
   * Lists all period slots for the caller's school.
   */
  async getPeriodSlots(caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    return this.prisma.periodSlot.findMany({
      where: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
      },
      orderBy: {
        periodNumber: 'asc',
      },
    });
  }

  /**
   * Registers a Classroom or Laboratory in a school campus.
   */
  async createRoom(dto: CreateRoomDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const campus = await this.prisma.campus.findUnique({
      where: { id: dto.campusId },
    });

    if (!campus) {
      throw new NotFoundException({
        code: 'CAMPUS_NOT_FOUND',
        message: `Campus ${dto.campusId} not found`,
      });
    }

    if (!isSuperAdmin && caller.schoolId && campus.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Campus does not belong to caller school tenant',
      });
    }

    const existing = await this.prisma.room.findUnique({
      where: {
        campusId_roomNumber: {
          campusId: dto.campusId,
          roomNumber: dto.roomNumber,
        },
      },
    });

    if (existing) {
      throw new ConflictException({
        code: 'ROOM_ALREADY_EXISTS',
        message: `Room ${dto.roomNumber} already registered at this campus`,
      });
    }

    return this.prisma.room.create({
      data: {
        campusId: dto.campusId,
        roomNumber: dto.roomNumber,
        capacity: dto.capacity || 50,
        isLaboratory: dto.isLaboratory || false,
      },
    });
  }

  /**
   * Lists rooms at the caller's school.
   */
  async getRooms(caller: CallerContext, campusId?: string) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    return this.prisma.room.findMany({
      where: {
        campus: {
          ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
          ...(campusId ? { id: campusId } : {}),
        },
      },
      include: {
        campus: true,
      },
      orderBy: {
        roomNumber: 'asc',
      },
    });
  }

  /**
   * Creates a TimetableEntry while strictly enforcing collision detection:
   * 1. Teacher double-booking check
   * 2. Room double-booking check
   * 3. Section double-booking check
   */
  async createEntry(dto: CreateTimetableEntryDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    // 1. Verify Section
    const section = await this.prisma.section.findUnique({
      where: { id: dto.sectionId },
      include: { gradeLevel: true },
    });
    if (!section) {
      throw new NotFoundException({
        code: 'SECTION_NOT_FOUND',
        message: `Section ${dto.sectionId} not found`,
      });
    }
    if (!isSuperAdmin && caller.schoolId && section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Section does not belong to caller school',
      });
    }

    // 2. Verify Subject
    const subject = await this.prisma.subject.findUnique({
      where: { id: dto.subjectId },
    });
    if (!subject) {
      throw new NotFoundException({
        code: 'SUBJECT_NOT_FOUND',
        message: `Subject ${dto.subjectId} not found`,
      });
    }

    // 3. Verify Teacher
    const teacher = await this.prisma.teacherProfile.findUnique({
      where: { id: dto.teacherId },
      include: { user: true },
    });
    if (!teacher) {
      throw new NotFoundException({
        code: 'TEACHER_NOT_FOUND',
        message: `Teacher ${dto.teacherId} not found`,
      });
    }

    // 4. Verify Room
    const room = await this.prisma.room.findUnique({
      where: { id: dto.roomId },
    });
    if (!room) {
      throw new NotFoundException({
        code: 'ROOM_NOT_FOUND',
        message: `Room ${dto.roomId} not found`,
      });
    }

    // 5. Verify PeriodSlot
    const periodSlot = await this.prisma.periodSlot.findUnique({
      where: { id: dto.periodSlotId },
    });
    if (!periodSlot) {
      throw new NotFoundException({
        code: 'PERIOD_SLOT_NOT_FOUND',
        message: `Period slot ${dto.periodSlotId} not found`,
      });
    }

    // ==========================================
    // STRICT CONFLICT DETECTION LOGIC
    // ==========================================

    // Conflict 1: Teacher Collision
    const teacherConflict = await this.prisma.timetableEntry.findFirst({
      where: {
        teacherId: dto.teacherId,
        periodSlotId: dto.periodSlotId,
        dayOfWeek: dto.dayOfWeek,
      },
      include: {
        section: true,
      },
    });
    if (teacherConflict) {
      throw new ConflictException({
        code: 'TIMETABLE_TEACHER_COLLISION',
        message: `Teacher is already scheduled to teach Section ${teacherConflict.section.name} on ${dto.dayOfWeek} at Period ${periodSlot.periodNumber}`,
      });
    }

    // Conflict 2: Room Collision
    const roomConflict = await this.prisma.timetableEntry.findFirst({
      where: {
        roomId: dto.roomId,
        periodSlotId: dto.periodSlotId,
        dayOfWeek: dto.dayOfWeek,
      },
      include: {
        section: true,
      },
    });
    if (roomConflict) {
      throw new ConflictException({
        code: 'TIMETABLE_ROOM_COLLISION',
        message: `Room ${room.roomNumber} is already booked for Section ${roomConflict.section.name} on ${dto.dayOfWeek} at Period ${periodSlot.periodNumber}`,
      });
    }

    // Conflict 3: Section Collision
    const sectionConflict = await this.prisma.timetableEntry.findFirst({
      where: {
        sectionId: dto.sectionId,
        periodSlotId: dto.periodSlotId,
        dayOfWeek: dto.dayOfWeek,
      },
      include: {
        subject: true,
      },
    });
    if (sectionConflict) {
      throw new ConflictException({
        code: 'TIMETABLE_SECTION_COLLISION',
        message: `Section ${section.name} already has ${sectionConflict.subject.name} scheduled on ${dto.dayOfWeek} at Period ${periodSlot.periodNumber}`,
      });
    }

    // Create entry
    const entry = await this.prisma.timetableEntry.create({
      data: {
        sectionId: dto.sectionId,
        subjectId: dto.subjectId,
        teacherId: dto.teacherId,
        roomId: dto.roomId,
        periodSlotId: dto.periodSlotId,
        dayOfWeek: dto.dayOfWeek,
      },
      include: {
        subject: true,
        teacher: { include: { user: true } },
        room: true,
        periodSlot: true,
      },
    });

    await this.auditService.log({
      schoolId: section.gradeLevel.schoolId,
      actorId: caller.userId,
      action: 'TIMETABLE.ENTRY_CREATED',
      resource: 'TimetableEntry',
      resourceId: entry.id,
      metadata: {
        sectionId: dto.sectionId,
        subjectId: dto.subjectId,
        teacherId: dto.teacherId,
        roomId: dto.roomId,
        dayOfWeek: dto.dayOfWeek,
        periodNumber: periodSlot.periodNumber,
      },
    });

    return entry;
  }

  /**
   * Retrieves weekly timetable matrix for a Section.
   */
  async getSectionTimetable(sectionId: string, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: { gradeLevel: true },
    });

    if (!section) {
      throw new NotFoundException({
        code: 'SECTION_NOT_FOUND',
        message: `Section ${sectionId} not found`,
      });
    }

    if (!isSuperAdmin && caller.schoolId && section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Section does not belong to caller school',
      });
    }

    const entries = await this.prisma.timetableEntry.findMany({
      where: { sectionId },
      include: {
        subject: true,
        teacher: {
          include: {
            user: {
              select: {
                id: true,
                username: true,
              },
            },
          },
        },
        room: true,
        periodSlot: true,
      },
      orderBy: [
        { dayOfWeek: 'asc' },
        { periodSlot: { periodNumber: 'asc' } },
      ],
    });

    return {
      sectionId,
      sectionName: section.name,
      gradeLevel: section.gradeLevel.levelNumber,
      stream: section.gradeLevel.stream,
      entries,
    };
  }

  /**
   * Retrieves weekly timetable matrix for a Teacher.
   */
  async getTeacherTimetable(teacherId: string, caller: CallerContext) {
    const teacher = await this.prisma.teacherProfile.findUnique({
      where: { id: teacherId },
      include: { user: true },
    });

    if (!teacher) {
      throw new NotFoundException({
        code: 'TEACHER_NOT_FOUND',
        message: `Teacher ${teacherId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && teacher.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Teacher does not belong to caller school',
      });
    }

    const entries = await this.prisma.timetableEntry.findMany({
      where: { teacherId },
      include: {
        subject: true,
        section: {
          include: {
            gradeLevel: true,
          },
        },
        room: true,
        periodSlot: true,
      },
      orderBy: [
        { dayOfWeek: 'asc' },
        { periodSlot: { periodNumber: 'asc' } },
      ],
    });

    return {
      teacherId,
      employeeNumber: teacher.employeeNumber,
      entries,
    };
  }

  /**
   * Deletes a timetable entry.
   */
  async deleteEntry(id: string, caller: CallerContext) {
    const entry = await this.prisma.timetableEntry.findUnique({
      where: { id },
      include: {
        section: {
          include: {
            gradeLevel: true,
          },
        },
      },
    });

    if (!entry) {
      throw new NotFoundException({
        code: 'ENTRY_NOT_FOUND',
        message: `Timetable entry ${id} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && entry.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Timetable entry does not belong to caller school',
      });
    }

    await this.prisma.timetableEntry.delete({
      where: { id },
    });

    await this.auditService.log({
      schoolId: entry.section.gradeLevel.schoolId,
      actorId: caller.userId,
      action: 'TIMETABLE.ENTRY_DELETED',
      resource: 'TimetableEntry',
      resourceId: id,
    });

    return { success: true, id };
  }
}
