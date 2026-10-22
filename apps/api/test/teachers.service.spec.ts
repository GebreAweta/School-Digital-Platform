import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { TeachersService } from '../src/modules/teachers/teachers.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';

describe('TeachersService', () => {
  let teachersService: TeachersService;
  let prisma: PrismaService;
  let passwordHasher: PasswordHasherService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      teacherProfile: {
        count: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
      },
      teacherSubject: {
        findUnique: vi.fn(),
        upsert: vi.fn(),
        delete: vi.fn(),
      },
      subject: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
      },
      user: {
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      $transaction: vi.fn((callback) => callback(prisma)),
    } as unknown as PrismaService;

    passwordHasher = {
      hash: vi.fn().mockResolvedValue('$argon2id$mockTeacherHash'),
      verify: vi.fn(),
    } as unknown as PasswordHasherService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    teachersService = new TeachersService(prisma, passwordHasher, auditService);
  });

  describe('findAll', () => {
    it('should list teachers scoped to caller schoolId with assigned subjects', async () => {
      const mockTeachers = [
        {
          id: 'tch-1',
          employeeNumber: 'EMP/2017/001',
          qualification: 'B.Ed. in Mathematics',
          specialization: 'Calculus',
          user: { id: 'usr-1', username: 'solomon.m', schoolId: 'sch-001' },
          teacherSubjects: [{ subject: { code: 'MTH-10', name: 'Mathematics' } }],
          homeroomSections: [{ name: 'Section 10-A' }],
        },
      ];

      (prisma.teacherProfile.count as any).mockResolvedValue(1);
      (prisma.teacherProfile.findMany as any).mockResolvedValue(mockTeachers);

      const result = await teachersService.findAll(
        { page: 1, limit: 10, search: 'Mathematics' },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.data).toHaveLength(1);
      expect(result.data[0].employeeNumber).toBe('EMP/2017/001');
      expect(prisma.teacherProfile.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            user: { schoolId: 'sch-001' },
          }),
        }),
      );
    });

    it('should throw ForbiddenException if caller has no school context', async () => {
      await expect(
        teachersService.findAll({}, { userId: 'admin-1', roles: [RoleType.SCHOOL_ADMIN] }),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('create', () => {
    const createDto = {
      employeeNumber: 'EMP/2017/0088',
      qualification: 'M.Sc. in Physics, AAU',
      specialization: 'Quantum Mechanics',
      joiningDate: '2021-09-11',
      subjectIds: ['sub-phys-10'],
    };

    it('should create teacher user credentials, profile, and log TEACHER.CREATE', async () => {
      (prisma.teacherProfile.findUnique as any).mockResolvedValue(null);
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.subject.findMany as any).mockResolvedValue([{ id: 'sub-phys-10' }]);

      (prisma.user.create as any).mockResolvedValue({
        id: 'usr-tch-new',
        username: 'tch.emp20170088',
        schoolId: 'sch-001',
      });

      (prisma.teacherProfile.create as any).mockResolvedValue({
        id: 'tch-new',
        userId: 'usr-tch-new',
        ...createDto,
        teacherSubjects: [{ subjectId: 'sub-phys-10' }],
      });

      const result = await teachersService.create(
        createDto,
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        '127.0.0.1',
        'Mozilla',
      );

      expect(passwordHasher.hash).toHaveBeenCalledWith('Teacher@123');
      expect(result.id).toBe('tch-new');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'TEACHER.CREATE',
          resource: 'TeacherProfile',
          resourceId: 'tch-new',
          schoolId: 'sch-001',
        }),
      );
    });

    it('should throw ConflictException if employeeNumber is already in use', async () => {
      (prisma.teacherProfile.findUnique as any).mockResolvedValue({ id: 'existing' });

      await expect(
        teachersService.create(createDto, {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw BadRequestException if assigned subject does not belong to school', async () => {
      (prisma.teacherProfile.findUnique as any).mockResolvedValue(null);
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.subject.findMany as any).mockResolvedValue([]); // subject not found in school

      await expect(
        teachersService.create(createDto, {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('assignSubject', () => {
    it('should assign subject to teacher and log TEACHER.ASSIGN_SUBJECT', async () => {
      (prisma.teacherProfile.findFirst as any).mockResolvedValue({
        id: 'tch-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.subject.findUnique as any).mockResolvedValue({
        id: 'sub-1',
        code: 'ENG-10',
        schoolId: 'sch-001',
      });

      (prisma.teacherSubject.upsert as any).mockResolvedValue({
        id: 'ts-rel',
        teacherId: 'tch-1',
        subjectId: 'sub-1',
      });

      const result = await teachersService.assignSubject(
        'tch-1',
        { subjectId: 'sub-1' },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.id).toBe('ts-rel');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'TEACHER.ASSIGN_SUBJECT',
          resource: 'TeacherSubject',
        }),
      );
    });

    it('should throw ForbiddenException if subject belongs to a different school', async () => {
      (prisma.teacherProfile.findFirst as any).mockResolvedValue({
        id: 'tch-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.subject.findUnique as any).mockResolvedValue({
        id: 'sub-foreign',
        schoolId: 'sch-foreign',
      });

      await expect(
        teachersService.assignSubject(
          'tch-1',
          { subjectId: 'sub-foreign' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('unassignSubject', () => {
    it('should delete subject assignment and log TEACHER.UNASSIGN_SUBJECT', async () => {
      (prisma.teacherProfile.findFirst as any).mockResolvedValue({
        id: 'tch-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.teacherSubject.findUnique as any).mockResolvedValue({
        id: 'ts-rel-1',
        teacherId: 'tch-1',
        subjectId: 'sub-1',
      });

      (prisma.teacherSubject.delete as any).mockResolvedValue({});

      const result = await teachersService.unassignSubject('tch-1', 'sub-1', {
        userId: 'admin-1',
        schoolId: 'sch-001',
        roles: [RoleType.SCHOOL_ADMIN],
      });

      expect(result.message).toContain('successfully unassigned');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'TEACHER.UNASSIGN_SUBJECT',
          resource: 'TeacherSubject',
        }),
      );
    });

    it('should throw NotFoundException if assignment does not exist', async () => {
      (prisma.teacherProfile.findFirst as any).mockResolvedValue({
        id: 'tch-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.teacherSubject.findUnique as any).mockResolvedValue(null);

      await expect(
        teachersService.unassignSubject('tch-1', 'sub-unassigned', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
