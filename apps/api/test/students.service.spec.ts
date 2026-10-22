import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { StudentsService } from '../src/modules/students/students.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { Gender, EnrollmentStatus } from '@edunexus/database';

describe('StudentsService', () => {
  let studentsService: StudentsService;
  let prisma: PrismaService;
  let passwordHasher: PasswordHasherService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      studentProfile: {
        count: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      user: {
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      section: {
        findUnique: vi.fn(),
      },
      academicYear: {
        findUnique: vi.fn(),
      },
      enrollment: {
        create: vi.fn(),
      },
      $transaction: vi.fn((callback) => callback(prisma)),
    } as unknown as PrismaService;

    passwordHasher = {
      hash: vi.fn().mockResolvedValue('$argon2id$mockStudentPasswordHash'),
      verify: vi.fn(),
    } as unknown as PasswordHasherService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    studentsService = new StudentsService(prisma, passwordHasher, auditService);
  });

  describe('findAll', () => {
    it('should list students scoped to caller schoolId with pagination and masked medical notes for TEACHER', async () => {
      const mockStudents = [
        {
          id: 'stu-1',
          admissionNumber: 'ADM/2017/001',
          firstName: 'Abebe',
          fatherName: 'Kebede',
          grandfatherName: 'Tesfaye',
          gender: Gender.MALE,
          medicalConditions: 'Confidential: Severe Asthma',
          enrollments: [
            {
              id: 'enr-1',
              status: EnrollmentStatus.ENROLLED,
              section: { id: 'sec-10a', name: '10-A' },
            },
          ],
          user: { id: 'usr-stu-1', schoolId: 'sch-001' },
        },
      ];

      (prisma.studentProfile.count as any).mockResolvedValue(1);
      (prisma.studentProfile.findMany as any).mockResolvedValue(mockStudents);

      const result = await studentsService.findAll(
        { page: 1, limit: 10, search: 'Abebe' },
        { userId: 'tch-1', schoolId: 'sch-001', roles: [RoleType.TEACHER] },
      );

      expect(result.data).toHaveLength(1);
      expect(result.data[0].admissionNumber).toBe('ADM/2017/001');
      // Medical notes MUST be masked to null for TEACHER role
      expect(result.data[0].medicalConditions).toBeNull();
      expect(prisma.studentProfile.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            deletedAt: null,
            user: { schoolId: 'sch-001' },
          }),
        }),
      );
    });

    it('should unmask medicalConditions for COUNSELOR role in search results', async () => {
      const mockStudents = [
        {
          id: 'stu-1',
          admissionNumber: 'ADM/2017/001',
          firstName: 'Abebe',
          fatherName: 'Kebede',
          medicalConditions: 'Confidential: Severe Asthma',
          enrollments: [],
          user: { id: 'usr-stu-1', schoolId: 'sch-001' },
        },
      ];

      (prisma.studentProfile.count as any).mockResolvedValue(1);
      (prisma.studentProfile.findMany as any).mockResolvedValue(mockStudents);

      const result = await studentsService.findAll(
        {},
        { userId: 'couns-1', schoolId: 'sch-001', roles: [RoleType.COUNSELOR] },
      );

      expect(result.data[0].medicalConditions).toBe('Confidential: Severe Asthma');
    });

    it('should throw ForbiddenException if caller has no school context and is not SUPER_ADMIN', async () => {
      await expect(
        studentsService.findAll({}, { userId: 'usr-1', roles: [RoleType.TEACHER] }),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('create', () => {
    const createDto = {
      admissionNumber: 'ADM/2017/0099',
      firstName: 'Tigist',
      fatherName: 'Haile',
      grandfatherName: 'Belay',
      gender: Gender.FEMALE,
      dateOfBirth: '2008-04-10',
      emergencyContactName: 'Haile Belay',
      emergencyContactPhone: '+251911445566',
      medicalConditions: 'Mild peanut allergy',
      sectionId: 'sec-10b',
      academicYearId: 'ay-2017',
    };

    it('should admit student, hash credentials, and log STUDENT.ADMIT', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue(null);
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-10b',
        campus: { schoolId: 'sch-001' },
      });
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-2017',
        schoolId: 'sch-001',
      });

      (prisma.user.create as any).mockResolvedValue({
        id: 'usr-tigist',
        username: 'std.adm20170099',
        email: null,
        schoolId: 'sch-001',
      });

      (prisma.studentProfile.create as any).mockResolvedValue({
        id: 'stu-tigist',
        userId: 'usr-tigist',
        ...createDto,
      });

      (prisma.enrollment.create as any).mockResolvedValue({
        id: 'enr-tigist',
        studentId: 'stu-tigist',
        sectionId: 'sec-10b',
        academicYearId: 'ay-2017',
      });

      const result = await studentsService.create(
        createDto,
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        '127.0.0.1',
        'Mozilla',
      );

      expect(passwordHasher.hash).toHaveBeenCalledWith('Student@123');
      expect(result.id).toBe('stu-tigist');
      expect(result.admissionNumber).toBe('ADM/2017/0099');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'STUDENT.ADMIT',
          resource: 'StudentProfile',
          resourceId: 'stu-tigist',
          schoolId: 'sch-001',
        }),
      );
    });

    it('should throw ConflictException if admissionNumber is already registered', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue({ id: 'existing' });

      await expect(
        studentsService.create(createDto, {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw ForbiddenException if target section belongs to another school', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue(null);
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-foreign',
        campus: { schoolId: 'sch-other' },
      });

      await expect(
        studentsService.create(
          { ...createDto, sectionId: 'sec-foreign' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('findById', () => {
    it('should retrieve student and mask medical conditions for TEACHER', async () => {
      const mockStudent = {
        id: 'stu-1',
        userId: 'usr-stu-1',
        admissionNumber: 'ADM/2017/001',
        firstName: 'Abebe',
        fatherName: 'Kebede',
        medicalConditions: 'Confidential: Epilepsy',
        user: { id: 'usr-stu-1', schoolId: 'sch-001' },
        parentRelations: [],
        enrollments: [],
      };

      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockStudent);

      const result = await studentsService.findById('stu-1', {
        userId: 'tch-1',
        schoolId: 'sch-001',
        roles: [RoleType.TEACHER],
      });

      expect(result.id).toBe('stu-1');
      expect(result.medicalConditions).toBeNull();
    });

    it('should unmask medical conditions for verified linked PARENT', async () => {
      const mockStudent = {
        id: 'stu-1',
        userId: 'usr-stu-1',
        admissionNumber: 'ADM/2017/001',
        firstName: 'Abebe',
        medicalConditions: 'Confidential: Epilepsy',
        user: { id: 'usr-stu-1', schoolId: 'sch-001' },
        parentRelations: [
          {
            parent: {
              user: { id: 'parent-caller-id' },
            },
          },
        ],
        enrollments: [],
      };

      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockStudent);

      const result = await studentsService.findById('stu-1', {
        userId: 'parent-caller-id',
        schoolId: 'sch-001',
        roles: [RoleType.PARENT],
      });

      expect(result.medicalConditions).toBe('Confidential: Epilepsy');
    });

    it('should throw ForbiddenException on cross-tenant read attempt', async () => {
      const mockStudent = {
        id: 'stu-foreign',
        userId: 'usr-stu-2',
        user: { id: 'usr-stu-2', schoolId: 'sch-other' },
      };

      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockStudent);

      await expect(
        studentsService.findById('stu-foreign', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should throw NotFoundException if student not found', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(null);

      await expect(
        studentsService.findById('stu-missing', {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update student demographic info and log STUDENT.UPDATE', async () => {
      const existing = {
        id: 'stu-1',
        firstName: 'Abebe',
        fatherName: 'Kebede',
        emergencyContactPhone: '+251911223344',
        user: { schoolId: 'sch-001' },
      };

      const updated = {
        ...existing,
        emergencyContactPhone: '+251911999888',
      };

      (prisma.studentProfile.findFirst as any).mockResolvedValue(existing);
      (prisma.studentProfile.update as any).mockResolvedValue(updated);

      const result = await studentsService.update(
        'stu-1',
        { emergencyContactPhone: '+251911999888' },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.emergencyContactPhone).toBe('+251911999888');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'STUDENT.UPDATE',
          resource: 'StudentProfile',
          resourceId: 'stu-1',
        }),
      );
    });

    it('should throw ForbiddenException on cross-tenant update attempt', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue({
        id: 'stu-foreign',
        user: { schoolId: 'sch-foreign' },
      });

      await expect(
        studentsService.update(
          'stu-foreign',
          { firstName: 'Updated' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
