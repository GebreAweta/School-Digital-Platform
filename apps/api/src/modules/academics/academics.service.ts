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
import { AcademicStream, EnrollmentStatus, Prisma } from '@edunexus/database';
import {
  CreateGradeLevelDto,
  CreateSectionDto,
  CreateSubjectDto,
  EnrollStudentDto,
  BatchPromoteDto,
  CreateAcademicYearDto,
  CreateTermDto,
  UpdateTermDto,
} from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class AcademicsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Lists all grade levels for caller's school tenant.
   */
  async getGradeLevels(caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    return this.prisma.gradeLevel.findMany({
      where: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
      },
      orderBy: [{ levelNumber: 'asc' }, { stream: 'asc' }],
      include: {
        sections: {
          include: {
            campus: { select: { id: true, name: true } },
          },
        },
        subjects: true,
      },
    });
  }

  /**
   * Creates a grade level within the Ethiopian secondary education structure (9-12).
   */
  async createGradeLevel(
    dto: CreateGradeLevelDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    if (!isSuperAdmin && !targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const stream =
      dto.stream ||
      (dto.levelNumber <= 10 ? AcademicStream.GENERAL : AcademicStream.NATURAL_SCIENCE);

    const existing = await this.prisma.gradeLevel.findUnique({
      where: {
        schoolId_levelNumber_stream: {
          schoolId: targetSchoolId!,
          levelNumber: dto.levelNumber,
          stream,
        },
      },
    });

    if (existing) {
      throw new ConflictException(
        `Grade level ${dto.levelNumber} with stream '${stream}' already exists for this school`,
      );
    }

    const gradeLevel = await this.prisma.gradeLevel.create({
      data: {
        schoolId: targetSchoolId!,
        levelNumber: dto.levelNumber,
        name: dto.name,
        stream,
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'GRADE_LEVEL.CREATE',
      resource: 'GradeLevel',
      resourceId: gradeLevel.id,
      ipAddress,
      userAgent,
      metadata: {
        levelNumber: gradeLevel.levelNumber,
        stream: gradeLevel.stream,
        name: gradeLevel.name,
      },
    });

    return gradeLevel;
  }

  /**
   * Lists physical classroom sections for caller's school tenant.
   */
  async getSections(caller: CallerContext, gradeLevelId?: string, campusId?: string) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const where: Prisma.SectionWhereInput = {
      campus: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
      },
      ...(gradeLevelId ? { gradeLevelId } : {}),
      ...(campusId ? { campusId } : {}),
    };

    return this.prisma.section.findMany({
      where,
      orderBy: [{ gradeLevel: { levelNumber: 'asc' } }, { name: 'asc' }],
      include: {
        gradeLevel: true,
        campus: true,
        homeroomTeacher: {
          include: {
            user: { select: { id: true, username: true, email: true, phoneNumber: true } },
          },
        },
        _count: {
          select: {
            enrollments: { where: { status: EnrollmentStatus.ENROLLED } },
          },
        },
      },
    });
  }

  /**
   * Creates a section attached to a campus and grade level, ensuring capacity limits.
   */
  async createSection(
    dto: CreateSectionDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    if (!isSuperAdmin && !targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const campus = await this.prisma.campus.findUnique({
      where: { id: dto.campusId },
    });
    if (!campus) {
      throw new NotFoundException(`Campus '${dto.campusId}' not found`);
    }
    if (!isSuperAdmin && campus.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Campus does not belong to your school tenant',
      });
    }

    const gradeLevel = await this.prisma.gradeLevel.findUnique({
      where: { id: dto.gradeLevelId },
    });
    if (!gradeLevel) {
      throw new NotFoundException(`GradeLevel '${dto.gradeLevelId}' not found`);
    }
    if (!isSuperAdmin && gradeLevel.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'GradeLevel does not belong to your school tenant',
      });
    }

    if (dto.homeroomTeacherId) {
      const teacher = await this.prisma.teacherProfile.findUnique({
        where: { id: dto.homeroomTeacherId },
        include: { user: true },
      });
      if (!teacher) {
        throw new NotFoundException(`Homeroom teacher '${dto.homeroomTeacherId}' not found`);
      }
      if (!isSuperAdmin && teacher.user.schoolId !== targetSchoolId) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Teacher does not belong to your school tenant',
        });
      }
    }

    const existing = await this.prisma.section.findUnique({
      where: {
        gradeLevelId_name: {
          gradeLevelId: dto.gradeLevelId,
          name: dto.name,
        },
      },
    });

    if (existing) {
      throw new ConflictException(
        `Section '${dto.name}' already exists in grade level '${gradeLevel.name}'`,
      );
    }

    const section = await this.prisma.section.create({
      data: {
        campusId: dto.campusId,
        gradeLevelId: dto.gradeLevelId,
        name: dto.name,
        capacity: dto.capacity || 50,
        homeroomTeacherId: dto.homeroomTeacherId,
      },
      include: {
        gradeLevel: true,
        campus: true,
        homeroomTeacher: {
          include: { user: { select: { id: true, username: true } } },
        },
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'SECTION.CREATE',
      resource: 'Section',
      resourceId: section.id,
      ipAddress,
      userAgent,
      metadata: {
        name: section.name,
        campusId: section.campusId,
        gradeLevelId: section.gradeLevelId,
        capacity: section.capacity,
      },
    });

    return section;
  }

  /**
   * Lists subjects configured for caller's school tenant.
   */
  async getSubjects(caller: CallerContext, gradeLevelId?: string) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    return this.prisma.subject.findMany({
      where: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
        ...(gradeLevelId ? { gradeLevelId } : {}),
      },
      orderBy: [{ gradeLevel: { levelNumber: 'asc' } }, { code: 'asc' }],
      include: {
        gradeLevel: true,
        teacherSubjects: {
          include: {
            teacher: {
              include: {
                user: { select: { id: true, username: true } },
              },
            },
          },
        },
      },
    });
  }

  /**
   * Creates a curriculum subject.
   */
  async createSubject(
    dto: CreateSubjectDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    if (!isSuperAdmin && !targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const gradeLevel = await this.prisma.gradeLevel.findUnique({
      where: { id: dto.gradeLevelId },
    });
    if (!gradeLevel) {
      throw new NotFoundException(`GradeLevel '${dto.gradeLevelId}' not found`);
    }
    if (!isSuperAdmin && gradeLevel.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'GradeLevel does not belong to your school tenant',
      });
    }

    const code = dto.code.trim().toUpperCase();
    const existing = await this.prisma.subject.findUnique({
      where: {
        schoolId_code: {
          schoolId: targetSchoolId!,
          code,
        },
      },
    });

    if (existing) {
      throw new ConflictException(`Subject code '${code}' already exists in this school`);
    }

    const subject = await this.prisma.subject.create({
      data: {
        schoolId: targetSchoolId!,
        gradeLevelId: dto.gradeLevelId,
        code,
        name: dto.name,
        nameAmharic: dto.nameAmharic,
        periodsPerWeek: dto.periodsPerWeek || 4,
        isElective: dto.isElective || false,
      },
      include: {
        gradeLevel: true,
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'SUBJECT.CREATE',
      resource: 'Subject',
      resourceId: subject.id,
      ipAddress,
      userAgent,
      metadata: {
        code: subject.code,
        name: subject.name,
        gradeLevelId: subject.gradeLevelId,
      },
    });

    return subject;
  }

  /**
   * Enrolls a student into a section for a specific academic year.
   * Guarantees unique [studentId, academicYearId] and checks section capacity limits.
   */
  async enrollStudent(
    dto: EnrollStudentDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    if (!isSuperAdmin && !targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    // Verify student exists and belongs to school
    const student = await this.prisma.studentProfile.findUnique({
      where: { id: dto.studentId },
      include: { user: true },
    });
    if (!student) {
      throw new NotFoundException(`Student '${dto.studentId}' not found`);
    }
    if (!isSuperAdmin && student.user.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Student belongs to a different school tenant context',
      });
    }

    // Verify academic year exists and belongs to school
    const academicYear = await this.prisma.academicYear.findUnique({
      where: { id: dto.academicYearId },
    });
    if (!academicYear) {
      throw new NotFoundException(`Academic Year '${dto.academicYearId}' not found`);
    }
    if (!isSuperAdmin && academicYear.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Academic Year belongs to a different school tenant context',
      });
    }

    // Verify section exists and belongs to school
    const section = await this.prisma.section.findUnique({
      where: { id: dto.sectionId },
      include: {
        campus: true,
        _count: {
          select: {
            enrollments: { where: { status: EnrollmentStatus.ENROLLED } },
          },
        },
      },
    });
    if (!section) {
      throw new NotFoundException(`Section '${dto.sectionId}' not found`);
    }
    if (!isSuperAdmin && section.campus.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Section belongs to a different school tenant context',
      });
    }

    // Verify section capacity limit
    if (section._count.enrollments >= section.capacity) {
      throw new BadRequestException(
        `Section '${section.name}' has reached its maximum capacity limit of ${section.capacity} students`,
      );
    }

    // Enforce unique enrollment per academic year
    const existingEnrollment = await this.prisma.enrollment.findUnique({
      where: {
        studentId_academicYearId: {
          studentId: dto.studentId,
          academicYearId: dto.academicYearId,
        },
      },
    });

    if (existingEnrollment) {
      throw new ConflictException(
        `Student '${student.admissionNumber}' is already enrolled in this school for academic year '${academicYear.name}'`,
      );
    }

    const enrollment = await this.prisma.enrollment.create({
      data: {
        studentId: dto.studentId,
        academicYearId: dto.academicYearId,
        sectionId: dto.sectionId,
        rollNumber: dto.rollNumber,
        status: EnrollmentStatus.ENROLLED,
      },
      include: {
        student: { select: { id: true, admissionNumber: true, firstName: true, fatherName: true } },
        section: { include: { gradeLevel: true, campus: true } },
        academicYear: true,
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'ENROLLMENT.CREATE',
      resource: 'Enrollment',
      resourceId: enrollment.id,
      ipAddress,
      userAgent,
      metadata: {
        studentId: dto.studentId,
        sectionId: dto.sectionId,
        academicYearId: dto.academicYearId,
        admissionNumber: student.admissionNumber,
      },
    });

    return enrollment;
  }

  /**
   * Batch promotes or transfers students to a target section and academic year.
   */
  async batchPromote(
    dto: BatchPromoteDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    if (!isSuperAdmin && !targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const targetAcademicYear = await this.prisma.academicYear.findUnique({
      where: { id: dto.targetAcademicYearId },
    });
    if (!targetAcademicYear) {
      throw new NotFoundException(`Academic year '${dto.targetAcademicYearId}' not found`);
    }
    if (!isSuperAdmin && targetAcademicYear.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Target academic year belongs to a different school tenant context',
      });
    }

    const targetSection = await this.prisma.section.findUnique({
      where: { id: dto.targetSectionId },
      include: {
        campus: true,
        _count: {
          select: {
            enrollments: { where: { status: EnrollmentStatus.ENROLLED } },
          },
        },
      },
    });
    if (!targetSection) {
      throw new NotFoundException(`Target section '${dto.targetSectionId}' not found`);
    }
    if (!isSuperAdmin && targetSection.campus.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Target section belongs to a different school tenant context',
      });
    }

    const availableSeats = targetSection.capacity - targetSection._count.enrollments;
    if (dto.studentIds.length > availableSeats) {
      throw new BadRequestException(
        `Target section only has ${availableSeats} remaining seats, cannot accommodate ${dto.studentIds.length} students`,
      );
    }

    // Verify all students belong to school
    const students = await this.prisma.studentProfile.findMany({
      where: {
        id: { in: dto.studentIds },
        deletedAt: null,
        user: {
          ...(targetSchoolId && !isSuperAdmin ? { schoolId: targetSchoolId } : {}),
        },
      },
    });

    if (students.length !== dto.studentIds.length) {
      throw new BadRequestException('One or more students do not exist or belong to a different school');
    }

    const results = await this.prisma.$transaction(async (tx) => {
      const createdEnrollments = [];

      for (const studentId of dto.studentIds) {
        // Mark previous active enrollment as PROMOTED
        await tx.enrollment.updateMany({
          where: {
            studentId,
            status: EnrollmentStatus.ENROLLED,
          },
          data: {
            status: EnrollmentStatus.PROMOTED,
          },
        });

        // Upsert target enrollment
        const newEnrollment = await tx.enrollment.upsert({
          where: {
            studentId_academicYearId: {
              studentId,
              academicYearId: dto.targetAcademicYearId,
            },
          },
          create: {
            studentId,
            academicYearId: dto.targetAcademicYearId,
            sectionId: dto.targetSectionId,
            status: dto.status || EnrollmentStatus.ENROLLED,
          },
          update: {
            sectionId: dto.targetSectionId,
            status: dto.status || EnrollmentStatus.ENROLLED,
          },
        });

        createdEnrollments.push(newEnrollment);
      }

      return createdEnrollments;
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'ENROLLMENT.BATCH_PROMOTE',
      resource: 'Enrollment',
      resourceId: dto.targetSectionId,
      ipAddress,
      userAgent,
      metadata: {
        studentCount: dto.studentIds.length,
        targetSectionId: dto.targetSectionId,
        targetAcademicYearId: dto.targetAcademicYearId,
      },
    });

    return {
      message: `Successfully promoted and enrolled ${results.length} students into section '${targetSection.name}'`,
      promotedCount: results.length,
      targetSectionId: dto.targetSectionId,
      targetAcademicYearId: dto.targetAcademicYearId,
    };
  }

  /**
   * Lists all academic years for caller's school tenant.
   */
  async getAcademicYears(caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    return this.prisma.academicYear.findMany({
      where: isSuperAdmin && !schoolId ? {} : { schoolId: schoolId! },
      include: {
        terms: {
          orderBy: { termNumber: 'asc' },
        },
        _count: {
          select: {
            enrollments: true,
            feeSchedules: true,
          },
        },
      },
      orderBy: { ethiopianYear: 'desc' },
    });
  }

  /**
   * Retrieves the currently active academic year and terms for the school.
   */
  async getCurrentAcademicYear(caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const current = await this.prisma.academicYear.findFirst({
      where: {
        ...(isSuperAdmin && !schoolId ? {} : { schoolId: schoolId! }),
        isCurrent: true,
      },
      include: {
        terms: {
          orderBy: { termNumber: 'asc' },
        },
      },
    });

    if (current) {
      return current;
    }

    return this.prisma.academicYear.findFirst({
      where: isSuperAdmin && !schoolId ? {} : { schoolId: schoolId! },
      include: {
        terms: {
          orderBy: { termNumber: 'asc' },
        },
      },
      orderBy: { ethiopianYear: 'desc' },
    });
  }

  /**
   * Creates a new academic year for the school.
   */
  async createAcademicYear(
    dto: CreateAcademicYearDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const targetSchoolId = caller.schoolId;
    if (!targetSchoolId) {
      throw new BadRequestException({
        code: 'MISSING_SCHOOL_CONTEXT',
        message: 'School tenant context is required to configure an academic year',
      });
    }

    const existing = await this.prisma.academicYear.findUnique({
      where: {
        schoolId_ethiopianYear: {
          schoolId: targetSchoolId,
          ethiopianYear: dto.ethiopianYear,
        },
      },
    });

    if (existing) {
      throw new ConflictException({
        code: 'ACADEMIC_YEAR_EXISTS',
        message: `Academic year for Ethiopian Year ${dto.ethiopianYear} already exists in this school`,
      });
    }

    const academicYear = await this.prisma.$transaction(async (tx) => {
      if (dto.isCurrent) {
        await tx.academicYear.updateMany({
          where: { schoolId: targetSchoolId, isCurrent: true },
          data: { isCurrent: false },
        });
      }

      const created = await tx.academicYear.create({
        data: {
          schoolId: targetSchoolId,
          name: dto.name,
          ethiopianYear: dto.ethiopianYear,
          gregorianStart: new Date(dto.gregorianStart),
          gregorianEnd: new Date(dto.gregorianEnd),
          isCurrent: dto.isCurrent ?? false,
        },
      });

      const sem1Start = new Date(dto.gregorianStart);
      const sem2End = new Date(dto.gregorianEnd);
      const midTime = (sem1Start.getTime() + sem2End.getTime()) / 2;
      const sem1End = new Date(midTime - 7 * 24 * 60 * 60 * 1000);
      const sem2Start = new Date(midTime + 7 * 24 * 60 * 60 * 1000);

      await tx.term.createMany({
        data: [
          {
            academicYearId: created.id,
            name: 'Semester 1',
            termNumber: 1,
            startDate: sem1Start,
            endDate: sem1End,
            status: dto.isCurrent ? 'ACTIVE' : 'UPCOMING',
          },
          {
            academicYearId: created.id,
            name: 'Semester 2',
            termNumber: 2,
            startDate: sem2Start,
            endDate: sem2End,
            status: 'UPCOMING',
          },
        ],
      });

      return tx.academicYear.findUnique({
        where: { id: created.id },
        include: { terms: { orderBy: { termNumber: 'asc' } } },
      });
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'ACADEMIC_YEAR.CREATE',
      resource: 'AcademicYear',
      resourceId: academicYear?.id,
      ipAddress,
      userAgent,
      metadata: {
        name: dto.name,
        ethiopianYear: dto.ethiopianYear,
        isCurrent: dto.isCurrent,
      },
    });

    return academicYear;
  }

  /**
   * Sets the specified academic year as the active current year for the tenant.
   */
  async setCurrentAcademicYear(
    id: string,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    const academicYear = await this.prisma.academicYear.findUnique({
      where: { id },
    });

    if (!academicYear) {
      throw new NotFoundException(`Academic year '${id}' not found`);
    }

    if (!isSuperAdmin && targetSchoolId && academicYear.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Academic year belongs to a different school tenant context',
      });
    }

    await this.prisma.$transaction([
      this.prisma.academicYear.updateMany({
        where: { schoolId: academicYear.schoolId, isCurrent: true },
        data: { isCurrent: false },
      }),
      this.prisma.academicYear.update({
        where: { id },
        data: { isCurrent: true },
      }),
    ]);

    await this.auditService.log({
      schoolId: academicYear.schoolId,
      actorId: caller.userId,
      action: 'ACADEMIC_YEAR.SET_CURRENT',
      resource: 'AcademicYear',
      resourceId: id,
      ipAddress,
      userAgent,
      metadata: {
        academicYearId: id,
        ethiopianYear: academicYear.ethiopianYear,
      },
    });

    return this.prisma.academicYear.findUnique({
      where: { id },
      include: { terms: { orderBy: { termNumber: 'asc' } } },
    });
  }

  /**
   * Lists terms for an academic year or across the school.
   */
  async getTerms(caller: CallerContext, academicYearId?: string) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    return this.prisma.term.findMany({
      where: {
        ...(academicYearId ? { academicYearId } : {}),
        academicYear: isSuperAdmin && !schoolId ? {} : { schoolId: schoolId! },
      },
      include: {
        academicYear: true,
        _count: { select: { assessments: true, reportCards: true } },
      },
      orderBy: [{ academicYear: { ethiopianYear: 'desc' } }, { termNumber: 'asc' }],
    });
  }

  /**
   * Creates a term attached to an academic year.
   */
  async createTerm(
    dto: CreateTermDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    const academicYear = await this.prisma.academicYear.findUnique({
      where: { id: dto.academicYearId },
    });

    if (!academicYear) {
      throw new NotFoundException(`Academic Year '${dto.academicYearId}' not found`);
    }

    if (!isSuperAdmin && targetSchoolId && academicYear.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Academic Year belongs to a different school tenant context',
      });
    }

    const term = await this.prisma.term.create({
      data: {
        academicYearId: dto.academicYearId,
        name: dto.name,
        termNumber: dto.termNumber,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        status: dto.status || 'UPCOMING',
      },
      include: { academicYear: true },
    });

    await this.auditService.log({
      schoolId: academicYear.schoolId,
      actorId: caller.userId,
      action: 'TERM.CREATE',
      resource: 'Term',
      resourceId: term.id,
      ipAddress,
      userAgent,
      metadata: {
        name: dto.name,
        termNumber: dto.termNumber,
        academicYearId: dto.academicYearId,
      },
    });

    return term;
  }

  /**
   * Updates an existing term (dates, status, name).
   */
  async updateTerm(
    id: string,
    dto: UpdateTermDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    const term = await this.prisma.term.findUnique({
      where: { id },
      include: { academicYear: true },
    });

    if (!term) {
      throw new NotFoundException(`Term '${id}' not found`);
    }

    if (!isSuperAdmin && targetSchoolId && term.academicYear.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Term belongs to a different school tenant context',
      });
    }

    const updated = await this.prisma.term.update({
      where: { id },
      data: {
        ...(dto.name ? { name: dto.name } : {}),
        ...(dto.startDate ? { startDate: new Date(dto.startDate) } : {}),
        ...(dto.endDate ? { endDate: new Date(dto.endDate) } : {}),
        ...(dto.status ? { status: dto.status } : {}),
      },
      include: { academicYear: true },
    });

    await this.auditService.log({
      schoolId: term.academicYear.schoolId,
      actorId: caller.userId,
      action: 'TERM.UPDATE',
      resource: 'Term',
      resourceId: id,
      ipAddress,
      userAgent,
      metadata: { ...dto },
    });

    return updated;
  }
}
