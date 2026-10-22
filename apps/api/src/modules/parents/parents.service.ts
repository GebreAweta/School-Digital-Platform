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
import { Prisma, ParentRelationshipType, EnrollmentStatus } from '@edunexus/database';
import { CreateParentDto, LinkStudentDto, QueryParentsDto } from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class ParentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasherService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Lists parents in caller's school tenant with pagination and text search.
   */
  async findAll(query: QueryParentsDto, caller: CallerContext) {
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

    const where: Prisma.ParentProfileWhereInput = {
      user: {
        ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
      },
    };

    if (query.search) {
      const q = query.search.trim();
      where.OR = [
        { occupation: { contains: q, mode: 'insensitive' } },
        { workplace: { contains: q, mode: 'insensitive' } },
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

    const [total, parents] = await Promise.all([
      this.prisma.parentProfile.count({ where }),
      this.prisma.parentProfile.findMany({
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
          studentRelations: {
            include: {
              student: {
                select: {
                  id: true,
                  admissionNumber: true,
                  firstName: true,
                  fatherName: true,
                  gender: true,
                },
              },
            },
          },
        },
      }),
    ]);

    return {
      data: parents,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Creates parent User credentials + ParentProfile and links initial student if provided.
   */
  async create(
    dto: CreateParentDto,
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

    // Verify phone uniqueness
    const existingPhone = await this.prisma.user.findUnique({
      where: { phoneNumber: dto.phoneNumber },
    });
    if (existingPhone) {
      throw new ConflictException(`Phone number '${dto.phoneNumber}' is already registered`);
    }

    // Generate or validate username
    const username =
      dto.username?.trim().toLowerCase() ||
      `prt.${dto.phoneNumber.replace(/[^0-9]/g, '').slice(-8)}`;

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

    // Verify student if provided
    if (dto.studentId) {
      const student = await this.prisma.studentProfile.findUnique({
        where: { id: dto.studentId },
        include: { user: true },
      });
      if (!student) {
        throw new NotFoundException(`Student with ID '${dto.studentId}' not found`);
      }
      if (!isSuperAdmin && student.user.schoolId !== targetSchoolId) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Target student belongs to a different school tenant',
        });
      }
    }

    const rawPassword = dto.password || 'Parent@123';
    const passwordHash = await this.passwordHasher.hash(rawPassword);

    const parent = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          schoolId: targetSchoolId ?? undefined,
          username,
          email: dto.email ? dto.email.toLowerCase() : undefined,
          phoneNumber: dto.phoneNumber,
          passwordHash,
          isActive: true,
          userRoles: {
            create: { role: RoleType.PARENT as any },
          },
        },
      });

      const profile = await tx.parentProfile.create({
        data: {
          userId: user.id,
          occupation: dto.occupation,
          workplace: dto.workplace,
          alternatePhone: dto.alternatePhone,
          homeAddress: dto.homeAddress,
        },
      });

      let relation = null;
      if (dto.studentId) {
        relation = await tx.parentStudentRelation.create({
          data: {
            parentId: profile.id,
            studentId: dto.studentId,
            relationship: dto.relationship || ParentRelationshipType.FATHER,
            isPrimaryContact: dto.isPrimaryContact ?? false,
            hasFinancialCustody: dto.hasFinancialCustody ?? true,
          },
          include: {
            student: {
              select: {
                id: true,
                admissionNumber: true,
                firstName: true,
                fatherName: true,
              },
            },
          },
        });
      }

      return { profile, user, relation };
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'PARENT.CREATE',
      resource: 'ParentProfile',
      resourceId: parent.profile.id,
      ipAddress,
      userAgent,
      metadata: {
        parentId: parent.profile.id,
        userId: parent.user.id,
        phoneNumber: dto.phoneNumber,
        studentLinked: dto.studentId || null,
      },
    });

    return {
      ...parent.profile,
      user: {
        id: parent.user.id,
        username: parent.user.username,
        email: parent.user.email,
        phoneNumber: parent.user.phoneNumber,
      },
      studentRelations: parent.relation ? [parent.relation] : [],
    };
  }

  /**
   * Retrieves linked children for the authenticated parent caller.
   * Scoped strictly to verified children under caller's custody.
   */
  async getMyChildren(caller: CallerContext) {
    const parentProfile = await this.prisma.parentProfile.findUnique({
      where: { userId: caller.userId },
      include: {
        studentRelations: {
          include: {
            student: {
              include: {
                user: {
                  select: {
                    id: true,
                    isActive: true,
                    school: {
                      select: { id: true, name: true, code: true, phoneNumber: true },
                    },
                  },
                },
                enrollments: {
                  where: { status: EnrollmentStatus.ENROLLED },
                  take: 1,
                  orderBy: { enrolledAt: 'desc' },
                  include: {
                    academicYear: { select: { id: true, name: true, isCurrent: true, ethiopianYear: true } },
                    section: {
                      select: {
                        id: true,
                        name: true,
                        gradeLevel: { select: { id: true, levelNumber: true, name: true, stream: true } },
                        campus: { select: { id: true, name: true, address: true } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!parentProfile) {
      throw new NotFoundException('Parent profile not found for authenticated caller');
    }

    return parentProfile.studentRelations.map((rel) => {
      const student = rel.student;
      const currentEnrollment = student.enrollments[0] || null;

      return {
        relationshipId: rel.id,
        relationship: rel.relationship,
        isPrimaryContact: rel.isPrimaryContact,
        hasFinancialCustody: rel.hasFinancialCustody,
        student: {
          id: student.id,
          admissionNumber: student.admissionNumber,
          firstName: student.firstName,
          fatherName: student.fatherName,
          grandfatherName: student.grandfatherName,
          firstNameAmharic: student.firstNameAmharic,
          fatherNameAmharic: student.fatherNameAmharic,
          gender: student.gender,
          photoUrl: student.photoUrl,
          dateOfBirth: student.dateOfBirth,
          school: student.user.school,
          currentEnrollment: currentEnrollment
            ? {
                id: currentEnrollment.id,
                academicYear: currentEnrollment.academicYear,
                section: currentEnrollment.section,
              }
            : null,
        },
      };
    });
  }

  /**
   * Links an existing parent account to a student profile with custody permissions.
   */
  async linkStudent(
    parentId: string,
    dto: LinkStudentDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const targetSchoolId = caller.schoolId;

    const parent = await this.prisma.parentProfile.findFirst({
      where: {
        OR: [{ id: parentId }, { userId: parentId }],
      },
      include: { user: true },
    });

    if (!parent) {
      throw new NotFoundException(`Parent profile '${parentId}' not found`);
    }

    if (!isSuperAdmin && parent.user.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Parent belongs to a different school tenant',
      });
    }

    const student = await this.prisma.studentProfile.findFirst({
      where: {
        OR: [{ id: dto.studentId }, { userId: dto.studentId }],
      },
      include: { user: true },
    });

    if (!student) {
      throw new NotFoundException(`Student profile '${dto.studentId}' not found`);
    }

    if (!isSuperAdmin && student.user.schoolId !== targetSchoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Student belongs to a different school tenant',
      });
    }

    const relation = await this.prisma.parentStudentRelation.upsert({
      where: {
        parentId_studentId: {
          parentId: parent.id,
          studentId: student.id,
        },
      },
      create: {
        parentId: parent.id,
        studentId: student.id,
        relationship: dto.relationship,
        isPrimaryContact: dto.isPrimaryContact ?? false,
        hasFinancialCustody: dto.hasFinancialCustody ?? true,
      },
      update: {
        relationship: dto.relationship,
        ...(dto.isPrimaryContact !== undefined ? { isPrimaryContact: dto.isPrimaryContact } : {}),
        ...(dto.hasFinancialCustody !== undefined ? { hasFinancialCustody: dto.hasFinancialCustody } : {}),
      },
      include: {
        parent: { include: { user: { select: { id: true, username: true } } } },
        student: { select: { id: true, admissionNumber: true, firstName: true, fatherName: true } },
      },
    });

    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'PARENT.LINK_STUDENT',
      resource: 'ParentStudentRelation',
      resourceId: relation.id,
      ipAddress,
      userAgent,
      metadata: {
        parentId: parent.id,
        studentId: student.id,
        relationship: dto.relationship,
      },
    });

    return relation;
  }
}
