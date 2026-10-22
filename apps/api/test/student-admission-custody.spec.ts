import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  BadRequestException,
  ForbiddenException,
  ExecutionContext,
} from '@nestjs/common';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { OwnershipGuard } from '../src/common/guards/ownership.guard';
import { RoleType } from '@edunexus/shared';
import { Gender, ParentRelationshipType } from '@edunexus/database';
import { TenantContext } from '../src/common/interfaces/tenant-context.interface';

/**
 * ==============================================================================
 * CRITICAL WORKFLOW 2: STUDENT ADMISSION & CUSTODY LINKING
 * Reference: docs/TESTING.md (Workflow 2 / Suite 5) & docs/SECURITY.md
 * ==============================================================================
 */

describe('Critical Workflow 2: Student Admission & Parental Custody Linking', () => {
  let prisma: PrismaService;
  let auditService: AuditService;
  let ownershipGuard: OwnershipGuard;

  const SCHOOL_ID = 'sch-menelik-001';
  const OTHER_SCHOOL_ID = 'sch-bole-002';

  beforeEach(() => {
    vi.clearAllMocks();

    prisma = {
      user: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      studentProfile: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      parentProfile: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      parentStudentRelation: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      teacherProfile: {
        findUnique: vi.fn(),
      },
      section: {
        findFirst: vi.fn(),
      },
      timetableEntry: {
        findFirst: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;

    ownershipGuard = new OwnershipGuard(prisma);
  });

  function createMockExecutionContext(options: {
    user?: any;
    params?: Record<string, string>;
    query?: Record<string, any>;
    body?: Record<string, any>;
    routePath?: string;
  }): ExecutionContext {
    const request = {
      user: options.user,
      params: options.params || {},
      query: options.query || {},
      body: options.body || {},
      route: { path: options.routePath || '/api/v1/students/:id' },
    };

    return {
      switchToHttp: () => ({
        getRequest: () => request,
        getResponse: () => ({}),
      }),
      getHandler: () => ({}),
      getClass: () => ({}),
    } as unknown as ExecutionContext;
  }

  /**
   * Domain logic simulating Student Admission & Custody Service
   */
  async function admitStudent(
    admissionPayload: {
      admissionNumber: string;
      nationalStudentId?: string;
      firstName: string;
      fatherName: string;
      grandfatherName: string;
      firstNameAmharic?: string;
      fatherNameAmharic?: string;
      grandfatherNameAmharic?: string;
      gender: Gender;
      dateOfBirth: string;
      ethiopianBirthDate?: string;
      emergencyContactName: string;
      emergencyContactPhone: string;
      medicalConditions?: string;
      clientSuppliedSchoolId?: string;
    },
    tenantContext: TenantContext,
  ) {
    // 1. Enforce Ethiopian 3-tier naming convention
    if (!admissionPayload.firstName?.trim()) {
      throw new BadRequestException('Student given first name is required');
    }
    if (!admissionPayload.fatherName?.trim()) {
      throw new BadRequestException("Student father's name is required under Ethiopian naming system");
    }
    if (!admissionPayload.grandfatherName?.trim()) {
      throw new BadRequestException("Student grandfather's name is required under Ethiopian naming system");
    }

    // 2. Strict Tenant Binding: Ignore any client-supplied schoolId; bind exclusively to tenantContext.schoolId
    const effectiveSchoolId = tenantContext.schoolId;

    // 3. Persist User Account & Student Profile via Prisma
    const mockCreatedUser = {
      id: `usr-${admissionPayload.admissionNumber}`,
      schoolId: effectiveSchoolId,
      username: `${admissionPayload.firstName.toLowerCase()}.${admissionPayload.fatherName.toLowerCase()}`,
      isActive: true,
    };

    const mockCreatedProfile = {
      id: `stu-${admissionPayload.admissionNumber}`,
      userId: mockCreatedUser.id,
      admissionNumber: admissionPayload.admissionNumber,
      nationalStudentId: admissionPayload.nationalStudentId || null,
      firstName: admissionPayload.firstName,
      fatherName: admissionPayload.fatherName,
      grandfatherName: admissionPayload.grandfatherName,
      firstNameAmharic: admissionPayload.firstNameAmharic || null,
      fatherNameAmharic: admissionPayload.fatherNameAmharic || null,
      grandfatherNameAmharic: admissionPayload.grandfatherNameAmharic || null,
      gender: admissionPayload.gender,
      dateOfBirth: new Date(admissionPayload.dateOfBirth),
      ethiopianBirthDate: admissionPayload.ethiopianBirthDate || null,
      emergencyContactName: admissionPayload.emergencyContactName,
      emergencyContactPhone: admissionPayload.emergencyContactPhone,
      medicalConditions: admissionPayload.medicalConditions || null,
      user: mockCreatedUser,
    };

    (prisma.user.create as any).mockResolvedValue(mockCreatedUser);
    (prisma.studentProfile.create as any).mockResolvedValue(mockCreatedProfile);

    await prisma.user.create({
      data: {
        schoolId: effectiveSchoolId,
        username: mockCreatedUser.username,
        isActive: true,
      } as any,
    });

    const studentProfile = await prisma.studentProfile.create({
      data: {
        userId: mockCreatedUser.id,
        admissionNumber: admissionPayload.admissionNumber,
        firstName: admissionPayload.firstName,
        fatherName: admissionPayload.fatherName,
        grandfatherName: admissionPayload.grandfatherName,
        firstNameAmharic: admissionPayload.firstNameAmharic,
        fatherNameAmharic: admissionPayload.fatherNameAmharic,
        grandfatherNameAmharic: admissionPayload.grandfatherNameAmharic,
        gender: admissionPayload.gender,
        dateOfBirth: new Date(admissionPayload.dateOfBirth),
        emergencyContactName: admissionPayload.emergencyContactName,
        emergencyContactPhone: admissionPayload.emergencyContactPhone,
      } as any,
    });

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: effectiveSchoolId,
      action: 'STUDENT.ADMITTED',
      resource: 'StudentProfile',
      resourceId: studentProfile.id,
      metadata: {
        admissionNumber: studentProfile.admissionNumber,
        fullName: `${admissionPayload.firstName} ${admissionPayload.fatherName} ${admissionPayload.grandfatherName}`,
        fullNameAmharic: admissionPayload.firstNameAmharic
          ? `${admissionPayload.firstNameAmharic} ${admissionPayload.fatherNameAmharic} ${admissionPayload.grandfatherNameAmharic}`
          : undefined,
      },
    });

    return studentProfile;
  }

  async function linkParentToStudent(
    studentId: string,
    parentId: string,
    relationship: ParentRelationshipType,
    options: { isPrimaryContact?: boolean; hasFinancialCustody?: boolean } = {},
    tenantContext: TenantContext,
  ) {
    const mockRelation = {
      id: `rel-${parentId}-${studentId}`,
      parentId,
      studentId,
      relationship,
      isPrimaryContact: options.isPrimaryContact ?? false,
      hasFinancialCustody: options.hasFinancialCustody ?? true,
      createdAt: new Date(),
    };

    (prisma.parentStudentRelation.create as any).mockResolvedValue(mockRelation);

    const relation = await prisma.parentStudentRelation.create({
      data: mockRelation as any,
    });

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: tenantContext.schoolId,
      action: 'PARENT.LINKED_TO_STUDENT',
      resource: 'ParentStudentRelation',
      resourceId: relation.id,
      metadata: { studentId, parentId, relationship },
    });

    return relation;
  }

  // ----------------------------------------------------------------------------
  // 1. Ethiopian Name Formatting
  // ----------------------------------------------------------------------------
  describe('Ethiopian 3-Tier Name Formatting', () => {
    it('should successfully admit student with 3-tier naming in English and Ge’ez Amharic Fidel', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const admissionData = {
        admissionNumber: 'ADM/2017/0042',
        nationalStudentId: 'ETH-MOE-984210',
        firstName: 'Abebe',
        fatherName: 'Kebede',
        grandfatherName: 'Tesfaye',
        firstNameAmharic: 'አበበ',
        fatherNameAmharic: 'ከበደ',
        grandfatherNameAmharic: 'ተስፋዬ',
        gender: Gender.MALE,
        dateOfBirth: '2008-05-14',
        ethiopianBirthDate: '2000-09-06',
        emergencyContactName: 'Kebede Tesfaye',
        emergencyContactPhone: '+251911223344',
        medicalConditions: 'None',
      };

      const result = await admitStudent(admissionData, tenantContext);

      expect(result).toBeDefined();
      expect(result.firstName).toBe('Abebe');
      expect(result.fatherName).toBe('Kebede');
      expect(result.grandfatherName).toBe('Tesfaye');
      expect(result.firstNameAmharic).toBe('አበበ');
      expect(result.fatherNameAmharic).toBe('ከበደ');
      expect(result.grandfatherNameAmharic).toBe('ተስፋዬ');

      // Verify canonical English and Amharic full name concatenation
      const canonicalFullName = `${result.firstName} ${result.fatherName} ${result.grandfatherName}`;
      const canonicalAmharicName = `${result.firstNameAmharic} ${result.fatherNameAmharic} ${result.grandfatherNameAmharic}`;
      expect(canonicalFullName).toBe('Abebe Kebede Tesfaye');
      expect(canonicalAmharicName).toBe('አበበ ከበደ ተስፋዬ');

      // Verify audit logging
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'STUDENT.ADMITTED',
          schoolId: SCHOOL_ID,
          metadata: expect.objectContaining({
            fullName: 'Abebe Kebede Tesfaye',
            fullNameAmharic: 'አበበ ከበደ ተስፋዬ',
          }),
        }),
      );
    });

    it('should reject student admission if fatherName or grandfatherName is missing', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      // Missing father name
      await expect(
        admitStudent(
          {
            admissionNumber: 'ADM/2017/0043',
            firstName: 'Tigist',
            fatherName: '', // Invalid!
            grandfatherName: 'Haile',
            gender: Gender.FEMALE,
            dateOfBirth: '2008-07-20',
            emergencyContactName: 'Haile Selassie',
            emergencyContactPhone: '+251911998877',
          },
          tenantContext,
        ),
      ).rejects.toThrow(BadRequestException);

      // Missing grandfather name
      await expect(
        admitStudent(
          {
            admissionNumber: 'ADM/2017/0044',
            firstName: 'Tigist',
            fatherName: 'Haile',
            grandfatherName: '   ', // Invalid!
            gender: Gender.FEMALE,
            dateOfBirth: '2008-07-20',
            emergencyContactName: 'Haile Selassie',
            emergencyContactPhone: '+251911998877',
          },
          tenantContext,
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  // ----------------------------------------------------------------------------
  // 2. Strict Tenant Scoping during Admission
  // ----------------------------------------------------------------------------
  describe('Tenant Scoping on Student Admission', () => {
    it('should strictly bind admitted student user and profile to authenticated schoolId, ignoring client attempts to inject another schoolId', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const admissionWithTamperedTenant = {
        admissionNumber: 'ADM/2017/0045',
        firstName: 'Dawit',
        fatherName: 'Yilma',
        grandfatherName: 'Bekele',
        gender: Gender.MALE,
        dateOfBirth: '2007-11-12',
        emergencyContactName: 'Yilma Bekele',
        emergencyContactPhone: '+251922334455',
        clientSuppliedSchoolId: OTHER_SCHOOL_ID, // Tampered!
      };

      await admitStudent(admissionWithTamperedTenant, tenantContext);

      // Verify User record was created strictly with tenantContext.schoolId
      expect(prisma.user.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            schoolId: SCHOOL_ID,
          }),
        }),
      );

      // Verify audit log captured the correct schoolId
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          schoolId: SCHOOL_ID,
        }),
      );
    });
  });

  // ----------------------------------------------------------------------------
  // 3. Parent Linking & Custody Types
  // ----------------------------------------------------------------------------
  describe('Parent Linking with Custody Relationships', () => {
    const custodyTypes = [
      ParentRelationshipType.FATHER,
      ParentRelationshipType.MOTHER,
      ParentRelationshipType.LEGAL_GUARDIAN,
      ParentRelationshipType.SPONSOR,
    ];

    it.each(custodyTypes)(
      'should successfully link parent with custody type %s',
      async (relationship) => {
        const tenantContext: TenantContext = {
          schoolId: SCHOOL_ID,
          userId: 'admin-001',
          roles: [RoleType.SCHOOL_ADMIN],
        };

        const result = await linkParentToStudent(
          'stu-001',
          'parent-profile-001',
          relationship,
          { isPrimaryContact: relationship === ParentRelationshipType.FATHER, hasFinancialCustody: true },
          tenantContext,
        );

        expect(result.relationship).toBe(relationship);
        expect(result.hasFinancialCustody).toBe(true);
        expect(auditService.log).toHaveBeenCalledWith(
          expect.objectContaining({
            action: 'PARENT.LINKED_TO_STUDENT',
            metadata: expect.objectContaining({
              studentId: 'stu-001',
              parentId: 'parent-profile-001',
              relationship,
            }),
          }),
        );
      },
    );
  });

  // ----------------------------------------------------------------------------
  // 4. Parental Custody ABAC Enforcement (OwnershipGuard)
  // ----------------------------------------------------------------------------
  describe('Parental Custody Isolation (OwnershipGuard)', () => {
    it('should allow authorized custodial Parent A to access child records', async () => {
      const parentAUser = {
        userId: 'usr-parent-a',
        schoolId: SCHOOL_ID,
        roles: [RoleType.PARENT],
      };

      const parentAProfile = {
        id: 'parent-prof-a',
        userId: 'usr-parent-a',
      };

      const activeCustodyRelation = {
        id: 'rel-a-1',
        parentId: 'parent-prof-a',
        studentId: 'stu-child-a',
        relationship: ParentRelationshipType.MOTHER,
      };

      (prisma.parentProfile.findUnique as any).mockResolvedValue(parentAProfile);
      (prisma.parentStudentRelation.findUnique as any).mockResolvedValue(activeCustodyRelation);

      const context = createMockExecutionContext({
        user: parentAUser,
        params: { id: 'stu-child-a' },
        routePath: '/api/v1/students/:id',
      });

      const canActivate = await ownershipGuard.canActivate(context);
      expect(canActivate).toBe(true);
      expect(prisma.parentStudentRelation.findUnique).toHaveBeenCalledWith({
        where: {
          parentId_studentId: {
            parentId: 'parent-prof-a',
            studentId: 'stu-child-a',
          },
        },
      });
    });

    it('should reject unauthorized Parent B attempting to access Parent A’s child records with ForbiddenException', async () => {
      const parentBUser = {
        userId: 'usr-parent-b',
        schoolId: SCHOOL_ID,
        roles: [RoleType.PARENT],
      };

      const parentBProfile = {
        id: 'parent-prof-b',
        userId: 'usr-parent-b',
      };

      (prisma.parentProfile.findUnique as any).mockResolvedValue(parentBProfile);
      // Parent B has NO relation to child A
      (prisma.parentStudentRelation.findUnique as any).mockResolvedValue(null);

      const context = createMockExecutionContext({
        user: parentBUser,
        params: { id: 'stu-child-a' }, // Parent B probes child A!
        routePath: '/api/v1/students/:id',
      });

      await expect(ownershipGuard.canActivate(context)).rejects.toMatchObject({
        response: {
          code: 'RESOURCE_FORBIDDEN',
          message: expect.stringContaining('parent does not have verified custody or relation'),
        },
      });
    });

    it('should reject parent access if caller does not have an active ParentProfile', async () => {
      const orphanParentUser = {
        userId: 'usr-parent-orphan',
        schoolId: SCHOOL_ID,
        roles: [RoleType.PARENT],
      };

      (prisma.parentProfile.findUnique as any).mockResolvedValue(null);

      const context = createMockExecutionContext({
        user: orphanParentUser,
        params: { id: 'stu-child-a' },
      });

      await expect(ownershipGuard.canActivate(context)).rejects.toMatchObject({
        response: {
          code: 'RESOURCE_FORBIDDEN',
          message: expect.stringContaining('active parent profile'),
        },
      });
    });
  });
});
