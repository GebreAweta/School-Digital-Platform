import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { RoleType } from '@edunexus/shared';
import {
  AttendanceType,
  AttendanceStatus,
} from '@edunexus/database';
import {
  CreateAttendanceSessionDto,
  BulkAttendanceRecordsDto,
  QueryAttendanceDto,
  RecordTeacherAttendanceDto,
} from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class AttendanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Helper to verify that a section belongs to the caller's school.
   */
  private async getVerifiedSection(sectionId: string, schoolId?: string, isSuperAdmin = false) {
    const section = await this.prisma.section.findUnique({
      where: { id: sectionId },
      include: {
        gradeLevel: true,
      },
    });

    if (!section) {
      throw new NotFoundException({
        code: 'SECTION_NOT_FOUND',
        message: `Section with ID ${sectionId} not found`,
      });
    }

    if (!isSuperAdmin && schoolId && section.gradeLevel.schoolId !== schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Section does not belong to caller school tenant',
      });
    }

    return section;
  }

  /**
   * Creates or retrieves an AttendanceSession for a section on a specific date.
   */
  async createOrGetSession(dto: CreateAttendanceSessionDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const section = await this.getVerifiedSection(dto.sectionId, caller.schoolId, isSuperAdmin);

    // Resolve teacher profile for current user
    const teacherProfile = await this.prisma.teacherProfile.findUnique({
      where: { userId: caller.userId },
    });

    // If teacher profile exists, use it; otherwise, use homeroom teacher of section or throw
    const teacherId = teacherProfile?.id || section.homeroomTeacherId;
    if (!teacherId) {
      throw new BadRequestException({
        code: 'NO_TEACHER_ASSIGNED',
        message: 'No authorized teacher identified to record attendance for this section',
      });
    }

    const sessionDate = new Date(dto.date);
    const sessionType = dto.type || AttendanceType.DAILY_SECTION;

    let session = await this.prisma.attendanceSession.findUnique({
      where: {
        sectionId_type_date: {
          sectionId: dto.sectionId,
          type: sessionType,
          date: sessionDate,
        },
      },
      include: {
        studentAttendances: true,
      },
    });

    if (!session) {
      session = await this.prisma.attendanceSession.create({
        data: {
          sectionId: dto.sectionId,
          teacherId,
          type: sessionType,
          date: sessionDate,
          notes: dto.notes,
        },
        include: {
          studentAttendances: true,
        },
      });

      await this.auditService.log({
        schoolId: section.gradeLevel.schoolId,
        actorId: caller.userId,
        action: 'ATTENDANCE.SESSION_CREATED',
        resource: 'AttendanceSession',
        resourceId: session.id,
        metadata: {
          sectionId: dto.sectionId,
          date: dto.date,
          type: sessionType,
        },
      });
    }

    return session;
  }

  /**
   * Bulk submits student roll-call records for an attendance session.
   */
  async submitRecords(
    sessionId: string,
    dto: BulkAttendanceRecordsDto,
    caller: CallerContext,
  ) {
    const session = await this.prisma.attendanceSession.findUnique({
      where: { id: sessionId },
      include: {
        section: {
          include: { gradeLevel: true },
        },
      },
    });

    if (!session) {
      throw new NotFoundException({
        code: 'SESSION_NOT_FOUND',
        message: `Attendance session ${sessionId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && session.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Attendance session does not belong to caller school tenant',
      });
    }

    // Execute bulk upsert in transaction
    const upsertPromises = dto.records.map((rec) =>
      this.prisma.studentAttendance.upsert({
        where: {
          attendanceSessionId_studentId: {
            attendanceSessionId: sessionId,
            studentId: rec.studentId,
          },
        },
        update: {
          status: rec.status,
          arrivalMinutesLate: rec.arrivalMinutesLate || 0,
          remarks: rec.remarks,
        },
        create: {
          attendanceSessionId: sessionId,
          studentId: rec.studentId,
          status: rec.status,
          arrivalMinutesLate: rec.arrivalMinutesLate || 0,
          remarks: rec.remarks,
        },
      }),
    );

    const savedRecords = await this.prisma.$transaction(upsertPromises);

    await this.auditService.log({
      schoolId: session.section.gradeLevel.schoolId,
      actorId: caller.userId,
      action: 'ATTENDANCE.RECORDS_SUBMITTED',
      resource: 'AttendanceSession',
      resourceId: sessionId,
      metadata: {
        totalSubmitted: savedRecords.length,
        sessionId,
      },
    });

    return {
      success: true,
      sessionId,
      count: savedRecords.length,
    };
  }

  /**
   * Computes monthly attendance statistics and history log for a single student.
   */
  async getStudentSummary(
    studentId: string,
    month?: number,
    year?: number,
    caller?: CallerContext,
  ) {
    const student = await this.prisma.studentProfile.findUnique({
      where: { id: studentId },
      include: {
        user: true,
      },
    });

    if (!student) {
      throw new NotFoundException({
        code: 'STUDENT_NOT_FOUND',
        message: `Student ${studentId} not found`,
      });
    }

    if (caller && !caller.roles.includes(RoleType.SUPER_ADMIN) && caller.schoolId && student.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Student does not belong to caller school tenant',
      });
    }

    // Build date filter
    const now = new Date();
    const targetYear = year || now.getFullYear();
    const targetMonth = month ? month - 1 : now.getMonth();

    const startOfMonth = new Date(Date.UTC(targetYear, targetMonth, 1));
    const endOfMonth = new Date(Date.UTC(targetYear, targetMonth + 1, 0, 23, 59, 59));

    const records = await this.prisma.studentAttendance.findMany({
      where: {
        studentId,
        attendanceSession: {
          date: {
            gte: startOfMonth,
            lte: endOfMonth,
          },
        },
      },
      include: {
        attendanceSession: {
          select: {
            date: true,
            type: true,
          },
        },
      },
      orderBy: {
        attendanceSession: {
          date: 'asc',
        },
      },
    });

    const totalSessions = records.length;
    const presentCount = records.filter((r) => r.status === AttendanceStatus.PRESENT).length;
    const absentCount = records.filter((r) => r.status === AttendanceStatus.ABSENT).length;
    const lateCount = records.filter((r) => r.status === AttendanceStatus.LATE).length;
    const excusedCount = records.filter((r) => r.status === AttendanceStatus.EXCUSED).length;

    // Rate: (present + late) / total
    const rate = totalSessions > 0 ? Number((((presentCount + lateCount) / totalSessions) * 100).toFixed(1)) : 100;

    return {
      studentId,
      period: {
        year: targetYear,
        month: targetMonth + 1,
      },
      statistics: {
        totalSessions,
        presentCount,
        absentCount,
        lateCount,
        excusedCount,
        attendanceRate: rate,
      },
      records: records.map((r) => ({
        id: r.id,
        date: r.attendanceSession.date,
        type: r.attendanceSession.type,
        status: r.status,
        arrivalMinutesLate: r.arrivalMinutesLate,
        remarks: r.remarks,
      })),
    };
  }

  /**
   * Generates school-wide attendance analytics for a specific calendar date.
   */
  async getSchoolAnalytics(dateStr: string, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const queryDate = new Date(dateStr);

    const sessions = await this.prisma.attendanceSession.findMany({
      where: {
        date: queryDate,
        section: {
          gradeLevel: {
            ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
          },
        },
      },
      include: {
        section: {
          include: {
            gradeLevel: true,
          },
        },
        studentAttendances: true,
      },
    });

    let totalRecorded = 0;
    let totalPresent = 0;
    let totalAbsent = 0;
    let totalLate = 0;

    const sectionBreakdown = sessions.map((s) => {
      const recs = s.studentAttendances;
      const secPresent = recs.filter((r) => r.status === AttendanceStatus.PRESENT).length;
      const secAbsent = recs.filter((r) => r.status === AttendanceStatus.ABSENT).length;
      const secLate = recs.filter((r) => r.status === AttendanceStatus.LATE).length;
      const total = recs.length;

      totalRecorded += total;
      totalPresent += secPresent;
      totalAbsent += secAbsent;
      totalLate += secLate;

      return {
        sectionId: s.sectionId,
        sectionName: s.section.name,
        gradeLevel: s.section.gradeLevel.levelNumber,
        stream: s.section.gradeLevel.stream,
        total,
        present: secPresent,
        absent: secAbsent,
        late: secLate,
        rate: total > 0 ? Number((((secPresent + secLate) / total) * 100).toFixed(1)) : 100,
      };
    });

    const overallRate =
      totalRecorded > 0 ? Number((((totalPresent + totalLate) / totalRecorded) * 100).toFixed(1)) : 100;

    return {
      date: dateStr,
      schoolId,
      overallRate,
      totals: {
        totalRecorded,
        totalPresent,
        totalAbsent,
        totalLate,
      },
      sectionBreakdown,
    };
  }

  /**
   * Records or updates daily attendance for a teacher.
   */
  async recordTeacherAttendance(dto: RecordTeacherAttendanceDto, caller: CallerContext) {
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

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && teacher.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Teacher does not belong to caller school tenant',
      });
    }

    const attendanceDate = new Date(dto.date);

    const record = await this.prisma.teacherAttendance.upsert({
      where: {
        teacherId_date: {
          teacherId: dto.teacherId,
          date: attendanceDate,
        },
      },
      update: {
        status: dto.status,
        checkInAt: dto.checkInAt ? new Date(dto.checkInAt) : undefined,
        checkOutAt: dto.checkOutAt ? new Date(dto.checkOutAt) : undefined,
        remarks: dto.remarks,
      },
      create: {
        teacherId: dto.teacherId,
        date: attendanceDate,
        status: dto.status,
        checkInAt: dto.checkInAt ? new Date(dto.checkInAt) : undefined,
        checkOutAt: dto.checkOutAt ? new Date(dto.checkOutAt) : undefined,
        remarks: dto.remarks,
      },
    });

    await this.auditService.log({
      schoolId: teacher.user.schoolId,
      actorId: caller.userId,
      action: 'TEACHER_ATTENDANCE.RECORDED',
      resource: 'TeacherAttendance',
      resourceId: record.id,
      metadata: {
        teacherId: dto.teacherId,
        date: dto.date,
        status: dto.status,
      },
    });

    return record;
  }
}
