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
import { Prisma } from '@edunexus/database';
import { CreateTeacherDto, AssignSubjectDto, QueryTeachersDto } from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class TeachersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasherService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Lists teachers in caller's school tenant with assigned subjects and homeroom sections.
   */
  async findAll(query: QueryTeachersDto, caller: CallerContext) {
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

    const where: Prisma.TeacherProfileWhereInput = {
      user: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
      },
    };

    if (query.subjectId) {
      where.teacherSubjects = {
        some: {
          subjectId: query.subjectId,
        },
      };
    }

    if (query.search) {
      const q = query.search.trim();
      where.OR = [
        { employeeNumber: { contains: q, mode: 'insensitive' } },
        { qualification: { contains: q, mode: 'insensitive' } },
        { specialization: { contains: q, mode: 'insensitive' } },
        {
          user: {
            OR: [
              { username: { contains: q, mode: 'insensitive' } },
              { email: { contains: q, mode: 'insensitive' } },
              { phoneNumber: { contains: q } },
            ],
          },
        },
      ];
    }

    const [total, teachers] = await Promise.all([
      this.prisma.teacherProfile.count({ where }),
      this.prisma.teacherProfile.findMany({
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
          teacherSubjects: {
            include: {
              subject: {
                select: {
                  id: true,
                  code: true,
                  name: true,
                  nameAmharic: true,
                  gradeLevel: {
                    select: { id: true, levelNumber: true, name: true, stream: true },
                  },
                },
              },
            },
          },
          homeroomSections: {
            select: {
              id: true,
              name: true,
              gradeLevel: { select: { id: true, levelNumber: true, name: true, stream: true } },
              campus: { select: { id: true, name: true } },
            },
          },
        },
      }),
    ]);

    return {
      data: teachers,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Creates teacher User credentials and TeacherProfile with optional initial subject assignments.
   */
  async create(
    dto: CreateTeacherDto,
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

    // Verify employee number uniqueness
    const existingEmployee = await this.prisma.teacherProfile.findUnique({
      where: { employeeNumber: dto.employeeNumber },
    });
    if (existingEmployee) {
      throw new ConflictException(`Teacher with employee number '${dto.employeeNumber}' already exists`);
    }

    // Generate or validate username
    const username =
      dto.username?.trim().toLowerCase() ||
      `tch.${dto.employeeNumber.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`;

    const existingUsername = await this.prisma.user.findUnique({
      where: { username },
    });
    if (existingUsername) {
      throw new ConflictException(`Username '${username}' is already taken`);
    }

    if (dto.email) {
      const existingEmail = await this.prisma.user.findUnique({
        where: { email: dto.email.toLowerCase() },
      });
      if (existingEmail) {
        throw new ConflictException(`Email '${dto.email}' is already in use`);
      }
    }

    if (dto.phoneNumber) {
      const existingPhone = await this.prisma.user.findUnique({
        where: { phoneNumber: dto.phoneNumber },
      });
      if (existingPhone) {
        throw new ConflictException(`Phone number '${dto.phoneNumber}' is already in use`);
      }
    }

    // Validate subject IDs if provided
    if (dto.subjectIds && dto.subjectIds.length > 0) {
      const subjects = await this.prisma.subject.findMany({
        where: {
          id: { in: dto.subjectIds },
          ...(isSuperAdmin ? {} : { schoolId: targetSchoolId }),
        },
      });
      if (subjects.length !== dto.subjectIds.length) {
        throw new BadRequestException('One or more specified subjects are invalid or belong to another school');
      }
    }

    const rawPassword = dto.password || 'Teacher@123';
    const passwordHash = await this.passwordHasher.hash(rawPassword);

    const teacher = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          schoolId: targetSchoolId ?? undefined,
          username,
          email: dto.email ? dto.email.toLowerCase() : undefined,
          phoneNumber: dto.phoneNumber,
          passwordHash,
          isActive: true,
          userRoles: {
            create: { role: RoleType.TEACHER as any },
          },
        },
      });

      const profile = await tx.teacherProfile.create({
        data: {
          userId: user.id,
          employeeNumber: dto.employeeNumber,
          qualification: dto.qualification,
          specialization: dto.specialization,
          joiningDate: new Date(dto.joiningDate),
          ...(dto.subjectIds && dto.subjectIds.length > 0
            ? {
                teacherSubjects: {
                  create: dto.subjectIds.map((subjectId) => ({ subjectId })),
                },
              }
            : {}),
        },
        include: {
          teacherSubjects: {
            include: {
              subject: true,
            },
          },
        },
      });

      return { profile, user };
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'TEACHER.CREATE',
      resource: 'TeacherProfile',
      resourceId: teacher.profile.id,
      ipAddress,
      userAgent,
      metadata: {
        employeeNumber: teacher.profile.employeeNumber,
        qualification: teacher.profile.qualification,
        specialization: teacher.profile.specialization,
        userId: teacher.user.id,
      },
    });

    return {
      ...teacher.profile,
      user: {
        id: teacher.user.id,
        username: teacher.user.username,
        email: teacher.user.email,
        phoneNumber: teacher.user.phoneNumber,
      },
    };
  }

  /**
   * Assigns a subject to a teacher within the same school tenant.
   */
  async assignSubject(
    teacherId: string,
    dto: AssignSubjectDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    const teacher = await this.prisma.teacherProfile.findFirst({
      where: {
        OR: [{ id: teacherId }, { userId: teacherId }],
      },
      include: { user: true },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher profile '${teacherId}' not found`);
    }

    if (!isSuperAdmin && teacher.user.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Teacher belongs to a different school tenant context',
      });
    }

    const subject = await this.prisma.subject.findUnique({
      where: { id: dto.subjectId },
    });

    if (!subject) {
      throw new NotFoundException(`Subject '${dto.subjectId}' not found`);
    }

    if (!isSuperAdmin && subject.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Subject belongs to a different school tenant context',
      });
    }

    const relation = await this.prisma.teacherSubject.upsert({
      where: {
        teacherId_subjectId: {
          teacherId: teacher.id,
          subjectId: subject.id,
        },
      },
      create: {
        teacherId: teacher.id,
        subjectId: subject.id,
      },
      update: {},
      include: {
        subject: {
          include: { gradeLevel: true },
        },
        teacher: {
          include: { user: { select: { id: true, username: true } } },
        },
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'TEACHER.ASSIGN_SUBJECT',
      resource: 'TeacherSubject',
      resourceId: relation.id,
      ipAddress,
      userAgent,
      metadata: {
        teacherId: teacher.id,
        subjectId: subject.id,
        subjectCode: subject.code,
      },
    });

    return relation;
  }

  /**
   * Removes subject assignment from a teacher.
   */
  async unassignSubject(
    teacherId: string,
    subjectId: string,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    const teacher = await this.prisma.teacherProfile.findFirst({
      where: {
        OR: [{ id: teacherId }, { userId: teacherId }],
      },
      include: { user: true },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher profile '${teacherId}' not found`);
    }

    if (!isSuperAdmin && teacher.user.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Teacher belongs to a different school tenant context',
      });
    }

    const existing = await this.prisma.teacherSubject.findUnique({
      where: {
        teacherId_subjectId: {
          teacherId: teacher.id,
          subjectId,
        },
      },
    });

    if (!existing) {
      throw new NotFoundException('Teacher is not currently assigned to this subject');
    }

    await this.prisma.teacherSubject.delete({
      where: {
        teacherId_subjectId: {
          teacherId: teacher.id,
          subjectId,
        },
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'TEACHER.UNASSIGN_SUBJECT',
      resource: 'TeacherSubject',
      resourceId: existing.id,
      ipAddress,
      userAgent,
      metadata: {
        teacherId: teacher.id,
        subjectId,
      },
    });

    return {
      message: 'Subject successfully unassigned from teacher',
      teacherId: teacher.id,
      subjectId,
    };
  }
}
