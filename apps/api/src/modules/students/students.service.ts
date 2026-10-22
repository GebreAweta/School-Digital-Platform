import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PasswordHasherService } from '../auth/services/password-hasher.service';
import { AuditService } from '../audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { Prisma, EnrollmentStatus } from '@edunexus/database';
import { CreateStudentDto, UpdateStudentDto, QueryStudentsDto } from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class StudentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasherService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Lists enrolled students with pagination, searching across names and admission numbers,
   * with optional grade-level and section filtering.
   */
  async findAll(query: QueryStudentsDto, caller: CallerContext) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    if (!isSuperAdmin && !schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Caller has no school tenant context',
      });
    }

    const where: Prisma.StudentProfileWhereInput = {
      deletedAt: null,
      user: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
      },
    };

    if (query.admissionNumber) {
      where.admissionNumber = {
        contains: query.admissionNumber.trim(),
        mode: 'insensitive',
      };
    }

    if (query.search) {
      const q = query.search.trim();
      where.OR = [
        { firstName: { contains: q, mode: 'insensitive' } },
        { fatherName: { contains: q, mode: 'insensitive' } },
        { grandfatherName: { contains: q, mode: 'insensitive' } },
        { firstNameAmharic: { contains: q } },
        { fatherNameAmharic: { contains: q } },
        { grandfatherNameAmharic: { contains: q } },
        { admissionNumber: { contains: q, mode: 'insensitive' } },
      ];
    }

    if (query.gradeLevelId) {
      where.enrollments = {
        some: {
          section: { gradeLevelId: query.gradeLevelId },
          status: EnrollmentStatus.ENROLLED,
        },
      };
    }

    if (query.sectionId) {
      where.enrollments = {
        some: {
          sectionId: query.sectionId,
          status: EnrollmentStatus.ENROLLED,
        },
      };
    }

    const [total, students] = await Promise.all([
      this.prisma.studentProfile.count({ where }),
      this.prisma.studentProfile.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              id: true,
              username: true,
              email: true,
              phoneNumber: true,
              isActive: true,
              schoolId: true,
            },
          },
          enrollments: {
            where: { status: EnrollmentStatus.ENROLLED },
            take: 1,
            orderBy: { enrolledAt: 'desc' },
            include: {
              academicYear: { select: { id: true, name: true, isCurrent: true } },
              section: {
                select: {
                  id: true,
                  name: true,
                  gradeLevel: { select: { id: true, levelNumber: true, name: true, stream: true } },
                  campus: { select: { id: true, name: true } },
                },
              },
            },
          },
        },
      }),
    ]);

    // Mask sensitive PII in search list for non-authorized roles
    const canViewMedical = this.checkMedicalAccessRoles(caller.roles);
    const sanitizedStudents = students.map((s) => ({
      ...s,
      medicalConditions: canViewMedical ? s.medicalConditions : null,
      currentEnrollment: s.enrollments[0] || null,
    }));

    return {
      data: sanitizedStudents,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Admits a new student: Provisions User account, StudentProfile, and optional initial section Enrollment.
   */
  async create(
    dto: CreateStudentDto,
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

    // Check admissionNumber uniqueness
    const existingAdmission = await this.prisma.studentProfile.findUnique({
      where: { admissionNumber: dto.admissionNumber },
    });
    if (existingAdmission) {
      throw new ConflictException(`Student with admission number '${dto.admissionNumber}' already exists`);
    }

    // Generate or sanitize username
    const username =
      dto.username?.trim().toLowerCase() ||
      `std.${dto.admissionNumber.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`;

    const existingUsername = await this.prisma.user.findUnique({
      where: { username },
    });
    if (existingUsername) {
      throw new ConflictException(`Username '${username}' is already taken. Please specify a custom username.`);
    }

    // Check email uniqueness if provided
    if (dto.email) {
      const existingEmail = await this.prisma.user.findUnique({
        where: { email: dto.email.toLowerCase() },
      });
      if (existingEmail) {
        throw new ConflictException(`Email '${dto.email}' is already in use`);
      }
    }

    // Hash password with Argon2id
    const rawPassword = dto.password || 'Student@123';
    const passwordHash = await this.passwordHasher.hash(rawPassword);

    // If sectionId is provided, validate it belongs to caller's school
    if (dto.sectionId) {
      const section = await this.prisma.section.findUnique({
        where: { id: dto.sectionId },
        include: { campus: true },
      });
      if (!section) {
        throw new NotFoundException(`Section '${dto.sectionId}' not found`);
      }
      if (!isSuperAdmin && section.campus.schoolId !== targetSchoolId) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Section does not belong to your school tenant context',
        });
      }
    }

    if (dto.academicYearId) {
      const academicYear = await this.prisma.academicYear.findUnique({
        where: { id: dto.academicYearId },
      });
      if (!academicYear) {
        throw new NotFoundException(`Academic Year '${dto.academicYearId}' not found`);
      }
      if (!isSuperAdmin && academicYear.schoolId !== targetSchoolId) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Academic Year does not belong to your school tenant context',
        });
      }
    }

    // Execute atomic creation in transaction
    const student = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          schoolId: targetSchoolId ?? undefined,
          username,
          email: dto.email ? dto.email.toLowerCase() : undefined,
          passwordHash,
          isActive: true,
          userRoles: {
            create: { role: RoleType.STUDENT as any },
          },
        },
      });

      const profile = await tx.studentProfile.create({
        data: {
          userId: user.id,
          admissionNumber: dto.admissionNumber,
          nationalStudentId: dto.nationalStudentId,
          firstName: dto.firstName,
          fatherName: dto.fatherName,
          grandfatherName: dto.grandfatherName,
          firstNameAmharic: dto.firstNameAmharic,
          fatherNameAmharic: dto.fatherNameAmharic,
          grandfatherNameAmharic: dto.grandfatherNameAmharic,
          gender: dto.gender,
          dateOfBirth: new Date(dto.dateOfBirth),
          ethiopianBirthDate: dto.ethiopianBirthDate,
          photoUrl: dto.photoUrl,
          bloodGroup: dto.bloodGroup,
          emergencyContactName: dto.emergencyContactName,
          emergencyContactPhone: dto.emergencyContactPhone,
          medicalConditions: dto.medicalConditions,
        },
      });

      let enrollment = null;
      if (dto.sectionId && dto.academicYearId) {
        enrollment = await tx.enrollment.create({
          data: {
            studentId: profile.id,
            sectionId: dto.sectionId,
            academicYearId: dto.academicYearId,
            status: EnrollmentStatus.ENROLLED,
          },
          include: {
            section: { include: { gradeLevel: true, campus: true } },
            academicYear: true,
          },
        });
      }

      return { profile, user, enrollment };
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'STUDENT.ADMIT',
      resource: 'StudentProfile',
      resourceId: student.profile.id,
      ipAddress,
      userAgent,
      metadata: {
        admissionNumber: student.profile.admissionNumber,
        studentName: `${student.profile.firstName} ${student.profile.fatherName}`,
        userId: student.user.id,
        enrollmentId: student.enrollment?.id || null,
      },
    });

    return {
      ...student.profile,
      user: {
        id: student.user.id,
        username: student.user.username,
        email: student.user.email,
        schoolId: student.user.schoolId,
      },
      currentEnrollment: student.enrollment,
    };
  }

  /**
   * Retrieves single student profile with PII masking for medical conditions.
   * `medicalConditions` is ONLY visible to COUNSELOR, SCHOOL_ADMIN, PRINCIPAL, SUPER_ADMIN,
   * or the authorized parent / student themselves.
   */
  async findById(id: string, caller: CallerContext) {
    const student = await this.prisma.studentProfile.findFirst({
      where: {
        OR: [{ id }, { userId: id }],
        deletedAt: null,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
            phoneNumber: true,
            isActive: true,
            schoolId: true,
          },
        },
        parentRelations: {
          include: {
            parent: {
              include: {
                user: {
                  select: {
                    id: true,
                    username: true,
                    email: true,
                    phoneNumber: true,
                  },
                },
              },
            },
          },
        },
        enrollments: {
          orderBy: { enrolledAt: 'desc' },
          include: {
            academicYear: { select: { id: true, name: true, isCurrent: true, ethiopianYear: true } },
            section: {
              include: {
                gradeLevel: true,
                campus: true,
              },
            },
          },
        },
      },
    });

    if (!student) {
      throw new NotFoundException(`Student with ID '${id}' not found`);
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && student.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Access denied: student belongs to another school tenant context',
      });
    }

    // Determine PII visibility for medicalConditions
    const isExecutiveOrCounselor = this.checkMedicalAccessRoles(caller.roles);
    const isSelf = caller.userId === student.userId;
    const isAuthorizedParent =
      caller.roles.includes(RoleType.PARENT) &&
      student.parentRelations.some((rel) => rel.parent.user.id === caller.userId);

    const canSeeMedical = isExecutiveOrCounselor || isSelf || isAuthorizedParent;

    return {
      ...student,
      medicalConditions: canSeeMedical ? student.medicalConditions : null,
      currentEnrollment: student.enrollments.find((e) => e.status === EnrollmentStatus.ENROLLED) || student.enrollments[0] || null,
    };
  }

  /**
   * Updates demographic information for an admitted student.
   */
  async update(
    id: string,
    dto: UpdateStudentDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const existing = await this.prisma.studentProfile.findFirst({
      where: {
        OR: [{ id }, { userId: id }],
        deletedAt: null,
      },
      include: { user: true },
    });

    if (!existing) {
      throw new NotFoundException(`Student with ID '${id}' not found`);
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && existing.user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Access denied: student belongs to another school tenant context',
      });
    }

    const updateData: Prisma.StudentProfileUpdateInput = {};
    if (dto.firstName !== undefined) updateData.firstName = dto.firstName;
    if (dto.fatherName !== undefined) updateData.fatherName = dto.fatherName;
    if (dto.grandfatherName !== undefined) updateData.grandfatherName = dto.grandfatherName;
    if (dto.firstNameAmharic !== undefined) updateData.firstNameAmharic = dto.firstNameAmharic;
    if (dto.fatherNameAmharic !== undefined) updateData.fatherNameAmharic = dto.fatherNameAmharic;
    if (dto.grandfatherNameAmharic !== undefined) updateData.grandfatherNameAmharic = dto.grandfatherNameAmharic;
    if (dto.gender !== undefined) updateData.gender = dto.gender;
    if (dto.dateOfBirth !== undefined) updateData.dateOfBirth = new Date(dto.dateOfBirth);
    if (dto.ethiopianBirthDate !== undefined) updateData.ethiopianBirthDate = dto.ethiopianBirthDate;
    if (dto.photoUrl !== undefined) updateData.photoUrl = dto.photoUrl;
    if (dto.bloodGroup !== undefined) updateData.bloodGroup = dto.bloodGroup;
    if (dto.emergencyContactName !== undefined) updateData.emergencyContactName = dto.emergencyContactName;
    if (dto.emergencyContactPhone !== undefined) updateData.emergencyContactPhone = dto.emergencyContactPhone;
    if (dto.medicalConditions !== undefined) updateData.medicalConditions = dto.medicalConditions;
    if (dto.nationalStudentId !== undefined) updateData.nationalStudentId = dto.nationalStudentId;

    const updated = await this.prisma.studentProfile.update({
      where: { id: existing.id },
      data: updateData,
    });

    await this.auditService.log({
      schoolId: existing.user.schoolId,
      actorId: caller.userId,
      action: 'STUDENT.UPDATE',
      resource: 'StudentProfile',
      resourceId: existing.id,
      ipAddress,
      userAgent,
      metadata: {
        before: {
          firstName: existing.firstName,
          fatherName: existing.fatherName,
          emergencyContactPhone: existing.emergencyContactPhone,
        },
        after: {
          firstName: updated.firstName,
          fatherName: updated.fatherName,
          emergencyContactPhone: updated.emergencyContactPhone,
        },
      },
    });

    return updated;
  }

  private checkMedicalAccessRoles(roles: RoleType[]): boolean {
    const authorizedRoles: RoleType[] = [
      RoleType.SUPER_ADMIN,
      RoleType.SCHOOL_ADMIN,
      RoleType.PRINCIPAL,
      RoleType.VICE_PRINCIPAL,
      RoleType.COUNSELOR,
    ];
    return roles.some((r) => authorizedRoles.includes(r));
  }
}
