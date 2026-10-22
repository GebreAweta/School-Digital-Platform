import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { UsersService } from '../src/modules/users/users.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';

describe('UsersService', () => {
  let usersService: UsersService;
  let prisma: PrismaService;
  let passwordHasher: PasswordHasherService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      user: {
        count: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      userRole: {
        deleteMany: vi.fn(),
        createMany: vi.fn(),
      },
      session: {
        updateMany: vi.fn(),
      },
      $transaction: vi.fn((callback) => callback(prisma)),
    } as unknown as PrismaService;

    passwordHasher = {
      hash: vi.fn().mockResolvedValue('$argon2id$mockedHashedPassword'),
      verify: vi.fn(),
    } as unknown as PasswordHasherService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    usersService = new UsersService(prisma, passwordHasher, auditService);
  });

  describe('findAll', () => {
    it('should list users scoped to caller schoolId with pagination', async () => {
      const mockUsers = [
        {
          id: 'usr-1',
          schoolId: 'sch-001',
          username: 'teacher.abebe',
          email: 'abebe@school.edu.et',
          phoneNumber: '+251911000001',
          isActive: true,
          isMfaEnabled: false,
          lastLoginAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          userRoles: [{ role: RoleType.TEACHER }],
          school: { id: 'sch-001', name: 'Menelik II', code: 'ENS-AA-001' },
        },
      ];

      (prisma.user.count as any).mockResolvedValue(1);
      (prisma.user.findMany as any).mockResolvedValue(mockUsers);

      const result = await usersService.findAll(
        { page: 1, limit: 10, role: RoleType.TEACHER },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.data).toHaveLength(1);
      expect(result.data[0].roles).toContain(RoleType.TEACHER);
      expect(prisma.user.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            schoolId: 'sch-001',
            deletedAt: null,
            userRoles: { some: { role: RoleType.TEACHER } },
          }),
        }),
      );
    });

    it('should throw ForbiddenException if non-SUPER_ADMIN has no school context', async () => {
      await expect(
        usersService.findAll({}, { userId: 'admin-1', roles: [RoleType.SCHOOL_ADMIN] }),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should allow SUPER_ADMIN to query users across schools or specify schoolId', async () => {
      (prisma.user.count as any).mockResolvedValue(0);
      (prisma.user.findMany as any).mockResolvedValue([]);

      await usersService.findAll(
        { schoolId: 'sch-target' },
        { userId: 'super-1', roles: [RoleType.SUPER_ADMIN] },
      );

      expect(prisma.user.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            schoolId: 'sch-target',
          }),
        }),
      );
    });
  });

  describe('create', () => {
    const createDto = {
      username: 'kebede.b',
      email: 'kebede@school.et',
      phoneNumber: '+251911445566',
      password: 'StrongPassword123!',
      roles: [RoleType.TEACHER],
    };

    it('should hash password with Argon2id, create user with roles, and log audit', async () => {
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.user.create as any).mockResolvedValue({
        id: 'usr-new',
        schoolId: 'sch-001',
        username: createDto.username,
        email: createDto.email,
        phoneNumber: createDto.phoneNumber,
        passwordHash: '$argon2id$mockedHashedPassword',
        isActive: true,
        userRoles: [{ role: RoleType.TEACHER }],
        school: { id: 'sch-001', name: 'School 1', code: 'SCH-01' },
      });

      const result = await usersService.create(
        createDto,
        { userId: 'caller-admin', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        '127.0.0.1',
        'Mozilla',
      );

      expect(passwordHasher.hash).toHaveBeenCalledWith('StrongPassword123!');
      expect(result.id).toBe('usr-new');
      expect((result as any).passwordHash).toBeUndefined();
      expect(result.roles).toContain(RoleType.TEACHER);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'USER.CREATE',
          resource: 'User',
          resourceId: 'usr-new',
          schoolId: 'sch-001',
        }),
      );
    });

    it('should throw ConflictException if username is taken', async () => {
      (prisma.user.findUnique as any).mockResolvedValueOnce({ id: 'existing-usr' });

      await expect(
        usersService.create(createDto, {
          userId: 'caller-admin',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw ConflictException if email is taken', async () => {
      (prisma.user.findUnique as any)
        .mockResolvedValueOnce(null) // username check
        .mockResolvedValueOnce({ id: 'existing-usr' }); // email check

      await expect(
        usersService.create(createDto, {
          userId: 'caller-admin',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw ConflictException if phone number is taken', async () => {
      (prisma.user.findUnique as any)
        .mockResolvedValueOnce(null) // username check
        .mockResolvedValueOnce(null) // email check
        .mockResolvedValueOnce({ id: 'existing-usr' }); // phone check

      await expect(
        usersService.create(createDto, {
          userId: 'caller-admin',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should prevent non-SUPER_ADMIN from assigning SUPER_ADMIN role', async () => {
      await expect(
        usersService.create(
          { ...createDto, roles: [RoleType.SUPER_ADMIN] },
          { userId: 'caller-admin', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('findById', () => {
    it('should return user profile without passwordHash or mfaSecret', async () => {
      const mockUser = {
        id: 'usr-1',
        schoolId: 'sch-001',
        username: 'solomon.t',
        email: 'solomon@edunexus.et',
        passwordHash: '$argon2id$secretHash',
        mfaSecret: 'JBSWY3DPEHPK3PXP',
        userRoles: [{ role: RoleType.TEACHER }],
        school: { id: 'sch-001', name: 'School 1', code: 'SCH-01' },
      };

      (prisma.user.findFirst as any).mockResolvedValue(mockUser);

      const result = await usersService.findById('usr-1', {
        userId: 'admin-1',
        schoolId: 'sch-001',
        roles: [RoleType.SCHOOL_ADMIN],
      });

      expect(result.id).toBe('usr-1');
      expect((result as any).passwordHash).toBeUndefined();
      expect((result as any).mfaSecret).toBeUndefined();
      expect(result.roles).toContain(RoleType.TEACHER);
    });

    it('should throw ForbiddenException if caller attempts cross-tenant access', async () => {
      const mockUser = {
        id: 'usr-foreign',
        schoolId: 'sch-other-school',
        userRoles: [{ role: RoleType.TEACHER }],
      };

      (prisma.user.findFirst as any).mockResolvedValue(mockUser);

      await expect(
        usersService.findById('usr-foreign', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should allow SUPER_ADMIN to view user from any school', async () => {
      const mockUser = {
        id: 'usr-foreign',
        schoolId: 'sch-other-school',
        userRoles: [{ role: RoleType.TEACHER }],
      };

      (prisma.user.findFirst as any).mockResolvedValue(mockUser);

      const result = await usersService.findById('usr-foreign', {
        userId: 'super-admin',
        roles: [RoleType.SUPER_ADMIN],
      });

      expect(result.id).toBe('usr-foreign');
    });

    it('should throw NotFoundException if user is not found', async () => {
      (prisma.user.findFirst as any).mockResolvedValue(null);

      await expect(
        usersService.findById('usr-none', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update user info and re-hash password if provided', async () => {
      const existing = {
        id: 'usr-1',
        schoolId: 'sch-001',
        email: 'old@school.et',
        phoneNumber: '+251911000001',
        isActive: true,
        userRoles: [{ role: RoleType.TEACHER }],
      };

      const updated = {
        ...existing,
        phoneNumber: '+251911999999',
        userRoles: [{ role: RoleType.TEACHER }],
        school: { id: 'sch-001', name: 'School 1', code: 'SCH-01' },
      };

      (prisma.user.findFirst as any).mockResolvedValue(existing);
      (prisma.user.findUnique as any).mockResolvedValue(null); // phone uniqueness check
      (prisma.user.update as any).mockResolvedValue(updated);

      const result = await usersService.update(
        'usr-1',
        { phoneNumber: '+251911999999', password: 'NewPassword123!' },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(passwordHasher.hash).toHaveBeenCalledWith('NewPassword123!');
      expect(result.phoneNumber).toBe('+251911999999');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'USER.UPDATE',
          resource: 'User',
          resourceId: 'usr-1',
        }),
      );
    });

    it('should throw ForbiddenException on cross-tenant update', async () => {
      (prisma.user.findFirst as any).mockResolvedValue({
        id: 'usr-foreign',
        schoolId: 'sch-other',
        userRoles: [],
      });

      await expect(
        usersService.update(
          'usr-foreign',
          { isActive: false },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should prevent non-SUPER_ADMIN from modifying SUPER_ADMIN user', async () => {
      (prisma.user.findFirst as any).mockResolvedValue({
        id: 'usr-super',
        schoolId: 'sch-001',
        userRoles: [{ role: RoleType.SUPER_ADMIN }],
      });

      await expect(
        usersService.update(
          'usr-super',
          { isActive: false },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('assignRoles', () => {
    it('should replace roles atomically in a transaction and log audit', async () => {
      const existing = {
        id: 'usr-1',
        schoolId: 'sch-001',
        userRoles: [{ role: RoleType.TEACHER }],
      };

      const updated = {
        id: 'usr-1',
        schoolId: 'sch-001',
        username: 'almaz.k',
        userRoles: [{ role: RoleType.TEACHER }, { role: RoleType.CLASS_TEACHER }],
        school: { id: 'sch-001', name: 'School 1', code: 'SCH-01' },
      };

      (prisma.user.findFirst as any).mockResolvedValue(existing);
      (prisma.userRole.deleteMany as any).mockResolvedValue({ count: 1 });
      (prisma.userRole.createMany as any).mockResolvedValue({ count: 2 });
      (prisma.user.findUnique as any).mockResolvedValue(updated);

      const result = await usersService.assignRoles(
        'usr-1',
        { roles: [RoleType.TEACHER, RoleType.CLASS_TEACHER] },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(prisma.userRole.deleteMany).toHaveBeenCalledWith({ where: { userId: 'usr-1' } });
      expect(prisma.userRole.createMany).toHaveBeenCalledWith({
        data: [
          { userId: 'usr-1', role: RoleType.TEACHER },
          { userId: 'usr-1', role: RoleType.CLASS_TEACHER },
        ],
      });
      expect(result.roles).toContain(RoleType.CLASS_TEACHER);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'USER.ROLES_UPDATE',
          resource: 'User',
          resourceId: 'usr-1',
        }),
      );
    });

    it('should throw ForbiddenException if non-SUPER_ADMIN tries to grant SUPER_ADMIN role', async () => {
      (prisma.user.findFirst as any).mockResolvedValue({
        id: 'usr-1',
        schoolId: 'sch-001',
        userRoles: [{ role: RoleType.TEACHER }],
      });

      await expect(
        usersService.assignRoles(
          'usr-1',
          { roles: [RoleType.SUPER_ADMIN] },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('softDelete', () => {
    it('should soft delete user and revoke all active sessions', async () => {
      const existing = {
        id: 'usr-to-delete',
        schoolId: 'sch-001',
        username: 'staff.delete',
        userRoles: [{ role: RoleType.TEACHER }],
      };

      (prisma.user.findFirst as any).mockResolvedValue(existing);
      (prisma.user.update as any).mockResolvedValue({ ...existing, deletedAt: new Date(), isActive: false });
      (prisma.session.updateMany as any).mockResolvedValue({ count: 2 });

      const result = await usersService.softDelete('usr-to-delete', {
        userId: 'admin-1',
        schoolId: 'sch-001',
        roles: [RoleType.SCHOOL_ADMIN],
      });

      expect(prisma.user.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { id: 'usr-to-delete' },
          data: expect.objectContaining({
            isActive: false,
            deletedAt: expect.any(Date),
          }),
        }),
      );
      expect(prisma.session.updateMany).toHaveBeenCalledWith({
        where: { userId: 'usr-to-delete', isRevoked: false },
        data: { isRevoked: true },
      });
      expect(result.message).toContain('successfully soft-deleted');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'USER.DELETE',
          resource: 'User',
          resourceId: 'usr-to-delete',
        }),
      );
    });

    it('should throw BadRequestException if caller tries to delete own account', async () => {
      await expect(
        usersService.softDelete('admin-1', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw ForbiddenException on cross-tenant delete attempt', async () => {
      (prisma.user.findFirst as any).mockResolvedValue({
        id: 'usr-other',
        schoolId: 'sch-other',
        userRoles: [{ role: RoleType.TEACHER }],
      });

      await expect(
        usersService.softDelete('usr-other', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
