import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { ParentsService } from '../src/modules/parents/parents.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { PasswordHasherService } from '../src/modules/auth/services/password-hasher.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { ParentRelationshipType, EnrollmentStatus } from '@edunexus/database';

describe('ParentsService', () => {
  let parentsService: ParentsService;
  let prisma: PrismaService;
  let passwordHasher: PasswordHasherService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      parentProfile: {
        count: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
      },
      parentStudentRelation: {
        create: vi.fn(),
        upsert: vi.fn(),
      },
      studentProfile: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      user: {
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      $transaction: vi.fn((callback) => callback(prisma)),
    } as unknown as PrismaService;

    passwordHasher = {
      hash: vi.fn().mockResolvedValue('$argon2id$mockParentHash'),
      verify: vi.fn(),
    } as unknown as PasswordHasherService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    parentsService = new ParentsService(prisma, passwordHasher, auditService);
  });

  describe('findAll', () => {
    it('should list parents scoped to caller schoolId', async () => {
      const mockParents = [
        {
          id: 'prt-1',
          occupation: 'Doctor',
          user: { id: 'usr-prt-1', username: 'parent.abebe', phoneNumber: '+251911223344' },
          studentRelations: [],
        },
      ];

      (prisma.parentProfile.count as any).mockResolvedValue(1);
      (prisma.parentProfile.findMany as any).mockResolvedValue(mockParents);

      const result = await parentsService.findAll(
        { page: 1, limit: 10, search: 'Doctor' },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.data).toHaveLength(1);
      expect(result.data[0].occupation).toBe('Doctor');
      expect(prisma.parentProfile.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            user: { schoolId: 'sch-001' },
          }),
        }),
      );
    });

    it('should throw ForbiddenException if caller has no school context', async () => {
      await expect(
        parentsService.findAll({}, { userId: 'admin-1', roles: [RoleType.SCHOOL_ADMIN] }),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('create', () => {
    const createDto = {
      phoneNumber: '+251911887766',
      occupation: 'Lecturer',
      studentId: 'stu-1',
      relationship: ParentRelationshipType.FATHER,
    };

    it('should create parent credentials, profile, link to student, and log PARENT.CREATE', async () => {
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.user.create as any).mockResolvedValue({
        id: 'usr-parent-new',
        username: 'prt.11887766',
        phoneNumber: createDto.phoneNumber,
      });

      (prisma.parentProfile.create as any).mockResolvedValue({
        id: 'prt-new',
        userId: 'usr-parent-new',
        occupation: createDto.occupation,
      });

      (prisma.parentStudentRelation.create as any).mockResolvedValue({
        id: 'rel-1',
        parentId: 'prt-new',
        studentId: 'stu-1',
        relationship: ParentRelationshipType.FATHER,
      });

      const result = await parentsService.create(
        createDto,
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        '127.0.0.1',
        'Mozilla',
      );

      expect(passwordHasher.hash).toHaveBeenCalledWith('Parent@123');
      expect(result.id).toBe('prt-new');
      expect(result.studentRelations).toHaveLength(1);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'PARENT.CREATE',
          resource: 'ParentProfile',
          resourceId: 'prt-new',
        }),
      );
    });

    it('should throw ConflictException if phone number is already registered', async () => {
      (prisma.user.findUnique as any).mockResolvedValueOnce({ id: 'existing-phone-user' });

      await expect(
        parentsService.create(createDto, {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });

    it('should throw ForbiddenException if target student belongs to a different school', async () => {
      (prisma.user.findUnique as any).mockResolvedValue(null);
      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-foreign',
        user: { schoolId: 'sch-foreign' },
      });

      await expect(
        parentsService.create(
          { ...createDto, studentId: 'stu-foreign' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('getMyChildren', () => {
    it('should return linked children with current enrollment details for authenticated parent', async () => {
      const mockParentProfile = {
        id: 'prt-caller',
        studentRelations: [
          {
            id: 'rel-1',
            relationship: ParentRelationshipType.MOTHER,
            isPrimaryContact: true,
            hasFinancialCustody: true,
            student: {
              id: 'stu-child-1',
              admissionNumber: 'ADM/2017/005',
              firstName: 'Lidiya',
              fatherName: 'Kebede',
              grandfatherName: 'Tesfaye',
              gender: 'FEMALE',
              dateOfBirth: new Date(),
              user: { school: { name: 'Menelik II School' } },
              enrollments: [
                {
                  id: 'enr-child-1',
                  status: EnrollmentStatus.ENROLLED,
                  academicYear: { name: '2017 E.C.' },
                  section: { name: 'Section 10-A' },
                },
              ],
            },
          },
        ],
      };

      (prisma.parentProfile.findUnique as any).mockResolvedValue(mockParentProfile);

      const result = await parentsService.getMyChildren({
        userId: 'parent-user-id',
        roles: [RoleType.PARENT],
      });

      expect(result).toHaveLength(1);
      expect(result[0].student.firstName).toBe('Lidiya');
      expect(result[0].student.currentEnrollment?.section.name).toBe('Section 10-A');
    });

    it('should throw NotFoundException if parent profile not found for caller', async () => {
      (prisma.parentProfile.findUnique as any).mockResolvedValue(null);

      await expect(
        parentsService.getMyChildren({ userId: 'unregistered-parent', roles: [RoleType.PARENT] }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('linkStudent', () => {
    it('should link parent to student and log PARENT.LINK_STUDENT', async () => {
      (prisma.parentProfile.findFirst as any).mockResolvedValue({
        id: 'prt-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.studentProfile.findFirst as any).mockResolvedValue({
        id: 'stu-1',
        user: { schoolId: 'sch-001' },
      });

      (prisma.parentStudentRelation.upsert as any).mockResolvedValue({
        id: 'rel-upserted',
        parentId: 'prt-1',
        studentId: 'stu-1',
        relationship: ParentRelationshipType.LEGAL_GUARDIAN,
      });

      const result = await parentsService.linkStudent(
        'prt-1',
        {
          studentId: 'stu-1',
          relationship: ParentRelationshipType.LEGAL_GUARDIAN,
          isPrimaryContact: true,
        },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.id).toBe('rel-upserted');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'PARENT.LINK_STUDENT',
          resource: 'ParentStudentRelation',
        }),
      );
    });

    it('should throw ForbiddenException if parent or student belongs to another school', async () => {
      (prisma.parentProfile.findFirst as any).mockResolvedValue({
        id: 'prt-foreign',
        user: { schoolId: 'sch-other' },
      });

      await expect(
        parentsService.linkStudent(
          'prt-foreign',
          { studentId: 'stu-1', relationship: ParentRelationshipType.FATHER },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });
});
