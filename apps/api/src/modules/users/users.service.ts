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
import { Prisma } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';
import {
  CreateUserDto,
  UpdateUserDto,
  AssignRolesDto,
  QueryUsersDto,
} from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordHasher: PasswordHasherService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Helper to strip sensitive secrets (passwordHash, mfaSecret) from user entity.
   */
  private sanitizeUser<T extends { passwordHash?: string; mfaSecret?: string | null }>(
    user: T,
  ): Omit<T, 'passwordHash' | 'mfaSecret'> {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, mfaSecret, ...safe } = user;
    return safe;
  }

  /**
   * Lists users in current school tenant with role filtering, text search, and pagination.
   * Enforces strict multi-tenant isolation.
   */
  async findAll(query: QueryUsersDto, caller: CallerContext) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    // Tenant boundary: non-SUPER_ADMIN can only list users in their own school
    let effectiveSchoolId: string | undefined = caller.schoolId;
    if (isSuperAdmin) {
      effectiveSchoolId = query.schoolId || caller.schoolId;
    } else {
      if (!caller.schoolId) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Caller has no valid school tenant context',
        });
      }
    }

    const where: Prisma.UserWhereInput = {
      deletedAt: null, // Exclude soft-deleted users
    };

    if (effectiveSchoolId) {
      where.schoolId = effectiveSchoolId;
    }

    if (query.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    if (query.role) {
      where.userRoles = {
        some: {
          role: query.role as any,
        },
      };
    }

    if (query.query) {
      const q = query.query.trim();
      where.OR = [
        { username: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { phoneNumber: { contains: q } },
      ];
    }

    const [total, users] = await Promise.all([
      this.prisma.user.count({ where }),
      this.prisma.user.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          schoolId: true,
          username: true,
          email: true,
          phoneNumber: true,
          isActive: true,
          isMfaEnabled: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
          userRoles: {
            select: {
              role: true,
            },
          },
          school: {
            select: {
              id: true,
              name: true,
              code: true,
            },
          },
        },
      }),
    ]);

    return {
      data: users.map((u) => ({
        ...u,
        roles: u.userRoles.map((r) => r.role as RoleType),
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Creates a new staff or student user account and assigns initial roles.
   * Uses Argon2id password hashing and logs an audit event.
   */
  async create(
    dto: CreateUserDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    // Tenant isolation: determine target school
    let targetSchoolId: string | undefined;
    if (isSuperAdmin) {
      targetSchoolId = dto.schoolId || caller.schoolId;
    } else {
      if (!caller.schoolId) {
        throw new ForbiddenException({
          code: 'TENANT_FORBIDDEN',
          message: 'Caller has no school tenant context',
        });
      }
      targetSchoolId = caller.schoolId;
    }

    // Security boundary: non-SUPER_ADMIN cannot assign SUPER_ADMIN role
    if (!isSuperAdmin && dto.roles.includes(RoleType.SUPER_ADMIN)) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: 'Only SUPER_ADMIN can assign the SUPER_ADMIN role',
      });
    }

    // Verify username uniqueness
    const existingUsername = await this.prisma.user.findUnique({
      where: { username: dto.username },
    });
    if (existingUsername) {
      throw new ConflictException(`Username '${dto.username}' is already taken`);
    }

    // Verify email uniqueness if provided
    if (dto.email) {
      const existingEmail = await this.prisma.user.findUnique({
        where: { email: dto.email.toLowerCase() },
      });
      if (existingEmail) {
        throw new ConflictException(`Email '${dto.email}' is already registered`);
      }
    }

    // Verify phone number uniqueness if provided
    if (dto.phoneNumber) {
      const existingPhone = await this.prisma.user.findUnique({
        where: { phoneNumber: dto.phoneNumber },
      });
      if (existingPhone) {
        throw new ConflictException(`Phone number '${dto.phoneNumber}' is already registered`);
      }
    }

    // Hash password with Argon2id
    const passwordHash = await this.passwordHasher.hash(dto.password);

    // Create user and roles atomically in transaction
    const newUser = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          schoolId: targetSchoolId ?? undefined,
          username: dto.username,
          email: dto.email ? dto.email.toLowerCase() : undefined,
          phoneNumber: dto.phoneNumber ?? undefined,
          passwordHash,
          isActive: dto.isActive ?? true,
          userRoles: {
            create: dto.roles.map((role) => ({ role: role as any })),
          },
        },
        include: {
          userRoles: {
            select: { role: true },
          },
          school: {
            select: { id: true, name: true, code: true },
          },
        },
      });

      return user;
    });

    const sanitized = this.sanitizeUser(newUser);

    // Audit log creation
    await this.auditService.log({
      schoolId: targetSchoolId,
      actorId: caller.userId,
      action: 'USER.CREATE',
      resource: 'User',
      resourceId: newUser.id,
      ipAddress,
      userAgent,
      metadata: {
        after: {
          id: sanitized.id,
          username: sanitized.username,
          email: sanitized.email,
          roles: sanitized.userRoles.map((r) => r.role),
          schoolId: sanitized.schoolId,
        },
      },
    });

    return {
      ...sanitized,
      roles: sanitized.userRoles.map((r) => r.role as RoleType),
    };
  }

  /**
   * Retrieves single user profile by ID with roles.
   * Guarantees zero passwordHash or secret exposure and enforces tenant boundary.
   */
  async findById(id: string, caller: CallerContext) {
    const user = await this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        userRoles: {
          select: { role: true },
        },
        school: {
          select: { id: true, name: true, code: true },
        },
      },
    });

    if (!user) {
      throw new NotFoundException(`User with ID '${id}' not found`);
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    // Tenant check: user must belong to caller's school unless caller is SUPER_ADMIN
    if (!isSuperAdmin && user.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Access denied: user belongs to another school tenant context',
      });
    }

    const sanitized = this.sanitizeUser(user);

    return {
      ...sanitized,
      roles: sanitized.userRoles.map((r) => r.role as RoleType),
    };
  }

  /**
   * Updates user profile (email, phone, status, or password).
   */
  async update(
    id: string,
    dto: UpdateUserDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const existing = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
      include: {
        userRoles: { select: { role: true } },
      },
    });

    if (!existing) {
      throw new NotFoundException(`User with ID '${id}' not found`);
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    // Tenant check
    if (!isSuperAdmin && existing.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Access denied: user belongs to another school tenant context',
      });
    }

    // Target is SUPER_ADMIN check
    const isTargetSuperAdmin = existing.userRoles.some(
      (r) => (r.role as string) === RoleType.SUPER_ADMIN,
    );
    if (isTargetSuperAdmin && !isSuperAdmin) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: 'Cannot update SUPER_ADMIN user without platform-wide permissions',
      });
    }

    const updateData: Prisma.UserUpdateInput = {};

    // Validate email if changed
    if (dto.email && dto.email.toLowerCase() !== existing.email?.toLowerCase()) {
      const emailTaken = await this.prisma.user.findUnique({
        where: { email: dto.email.toLowerCase() },
      });
      if (emailTaken) {
        throw new ConflictException(`Email '${dto.email}' is already in use`);
      }
      updateData.email = dto.email.toLowerCase();
    }

    // Validate phone if changed
    if (dto.phoneNumber && dto.phoneNumber !== existing.phoneNumber) {
      const phoneTaken = await this.prisma.user.findUnique({
        where: { phoneNumber: dto.phoneNumber },
      });
      if (phoneTaken) {
        throw new ConflictException(`Phone number '${dto.phoneNumber}' is already in use`);
      }
      updateData.phoneNumber = dto.phoneNumber;
    }

    if (dto.isActive !== undefined) {
      updateData.isActive = dto.isActive;
    }

    if (dto.password) {
      updateData.passwordHash = await this.passwordHasher.hash(dto.password);
    }

    const updated = await this.prisma.user.update({
      where: { id },
      data: updateData,
      include: {
        userRoles: { select: { role: true } },
        school: { select: { id: true, name: true, code: true } },
      },
    });

    const sanitized = this.sanitizeUser(updated);

    await this.auditService.log({
      schoolId: existing.schoolId,
      actorId: caller.userId,
      action: 'USER.UPDATE',
      resource: 'User',
      resourceId: id,
      ipAddress,
      userAgent,
      metadata: {
        before: {
          email: existing.email,
          phoneNumber: existing.phoneNumber,
          isActive: existing.isActive,
        },
        after: {
          email: sanitized.email,
          phoneNumber: sanitized.phoneNumber,
          isActive: sanitized.isActive,
          passwordReset: Boolean(dto.password),
        },
      },
    });

    return {
      ...sanitized,
      roles: sanitized.userRoles.map((r) => r.role as RoleType),
    };
  }

  /**
   * Assigns or updates roles for a user.
   */
  async assignRoles(
    id: string,
    dto: AssignRolesDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    const existing = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
      include: {
        userRoles: { select: { role: true } },
      },
    });

    if (!existing) {
      throw new NotFoundException(`User with ID '${id}' not found`);
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    if (!isSuperAdmin && existing.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Access denied: user belongs to another school tenant context',
      });
    }

    // Only SUPER_ADMIN can assign SUPER_ADMIN role
    if (!isSuperAdmin && dto.roles.includes(RoleType.SUPER_ADMIN)) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: 'Only SUPER_ADMIN can grant the SUPER_ADMIN role',
      });
    }

    // Only SUPER_ADMIN can modify existing SUPER_ADMIN user
    const isTargetSuperAdmin = existing.userRoles.some(
      (r) => (r.role as string) === RoleType.SUPER_ADMIN,
    );
    if (isTargetSuperAdmin && !isSuperAdmin) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: 'Cannot modify roles of a SUPER_ADMIN user without platform-wide permissions',
      });
    }

    const previousRoles = existing.userRoles.map((r) => r.role);

    // Atomically replace user roles in transaction
    const updated = await this.prisma.$transaction(async (tx) => {
      await tx.userRole.deleteMany({
        where: { userId: id },
      });

      await tx.userRole.createMany({
        data: dto.roles.map((role) => ({
          userId: id,
          role: role as any,
        })),
      });

      return tx.user.findUnique({
        where: { id },
        include: {
          userRoles: { select: { role: true } },
          school: { select: { id: true, name: true, code: true } },
        },
      });
    });

    if (!updated) {
      throw new NotFoundException(`User with ID '${id}' not found after role update`);
    }

    const sanitized = this.sanitizeUser(updated);

    await this.auditService.log({
      schoolId: existing.schoolId,
      actorId: caller.userId,
      action: 'USER.ROLES_UPDATE',
      resource: 'User',
      resourceId: id,
      ipAddress,
      userAgent,
      metadata: {
        previousRoles,
        newRoles: dto.roles,
      },
    });

    return {
      ...sanitized,
      roles: sanitized.userRoles.map((r) => r.role as RoleType),
    };
  }

  /**
   * Soft deletes a user account, marks inactive, and revokes all active authentication sessions.
   */
  async softDelete(
    id: string,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ) {
    if (id === caller.userId) {
      throw new BadRequestException('Cannot delete own authenticated account');
    }

    const existing = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
      include: {
        userRoles: { select: { role: true } },
      },
    });

    if (!existing) {
      throw new NotFoundException(`User with ID '${id}' not found`);
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    if (!isSuperAdmin && existing.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'TENANT_FORBIDDEN',
        message: 'Access denied: user belongs to another school tenant context',
      });
    }

    const isTargetSuperAdmin = existing.userRoles.some(
      (r) => (r.role as string) === RoleType.SUPER_ADMIN,
    );
    if (isTargetSuperAdmin && !isSuperAdmin) {
      throw new ForbiddenException({
        code: 'ROLE_UNAUTHORIZED',
        message: 'Cannot delete a SUPER_ADMIN account without platform-wide permissions',
      });
    }

    const now = new Date();

    await this.prisma.$transaction(async (tx) => {
      // 1. Soft delete and deactivate user
      await tx.user.update({
        where: { id },
        data: {
          deletedAt: now,
          isActive: false,
        },
      });

      // 2. Revoke all active sessions
      await tx.session.updateMany({
        where: { userId: id, isRevoked: false },
        data: { isRevoked: true },
      });
    });

    await this.auditService.log({
      schoolId: existing.schoolId,
      actorId: caller.userId,
      action: 'USER.DELETE',
      resource: 'User',
      resourceId: id,
      ipAddress,
      userAgent,
      metadata: {
        username: existing.username,
        deletedAt: now.toISOString(),
      },
    });

    return {
      message: `User account '${existing.username}' has been successfully soft-deleted`,
      deletedAt: now,
    };
  }
}
