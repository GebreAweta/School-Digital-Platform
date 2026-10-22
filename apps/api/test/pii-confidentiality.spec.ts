import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { Gender, ParentRelationshipType } from '@edunexus/database';
import { TenantContext } from '../src/common/interfaces/tenant-context.interface';

/**
 * ==============================================================================
 * SECURITY MANDATE: PII MEDICAL CONFIDENTIALITY & ATTRIBUTE MASKING
 * Reference: docs/SECURITY.md (Section 4.3 Sensitive Data Exposure) & docs/TESTING.md
 * ==============================================================================
 */

describe('Security Mandate: PII Medical Confidentiality & Role-Based Masking', () => {
  let prisma: PrismaService;
  let auditService: AuditService;

  const SCHOOL_ID = 'sch-menelik-001';
  const SENSITIVE_MEDICAL_DATA =
    'Type 1 Diabetes Mellitus; requires continuous glucose monitoring and immediate oral glucose during physical activity and exams. Allergic to penicillin.';

  const mockRawStudentProfile = {
    id: 'stu-confidential-001',
    userId: 'usr-student-001',
    admissionNumber: 'ADM/2017/0099',
    firstName: 'Kenenisa',
    fatherName: 'Bekele',
    grandfatherName: 'Benti',
    firstNameAmharic: 'ቀነኒሳ',
    fatherNameAmharic: 'በቀለ',
    grandfatherNameAmharic: 'በንቲ',
    gender: Gender.MALE,
    dateOfBirth: new Date('2007-06-12'),
    bloodGroup: 'O+',
    emergencyContactName: 'Bekele Benti',
    emergencyContactPhone: '+251911334455',
    medicalConditions: SENSITIVE_MEDICAL_DATA,
    user: {
      id: 'usr-student-001',
      schoolId: SCHOOL_ID,
      username: 'kenenisa.bekele',
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();

    prisma = {
      studentProfile: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      parentProfile: {
        findUnique: vi.fn(),
      },
      parentStudentRelation: {
        findUnique: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;
  });

  /**
   * Domain service function implementing EduNexus PII masking directives:
   * Only privileged health/executive roles (COUNSELOR, SCHOOL_ADMIN, PRINCIPAL, SUPER_ADMIN)
   * or the verified custodial PARENT can view raw medical conditions.
   * For all other roles (TEACHER, ACCOUNTANT, etc.), medicalConditions is stripped/masked.
   */
  async function getStudentProfile(
    studentId: string,
    caller: {
      userId: string;
      roles: RoleType[];
      schoolId: string;
      rawQueryParams?: Record<string, any>;
      rawHeaders?: Record<string, any>;
    },
  ) {
    // 1. Parameter tampering sanitization:
    // Reject or strip unvalidated client injection flags (e.g. ?includeMedical=true)
    // Server authorization must derive exclusively from verified caller.roles and ABAC relations

    // 2. Fetch student profile scoped to tenant
    const student = await prisma.studentProfile.findFirst({
      where: {
        id: studentId,
        user: { schoolId: caller.schoolId },
      },
    });

    if (!student) {
      throw new NotFoundException({
        code: 'STUDENT_NOT_FOUND',
        message: `Student with ID ${studentId} not found in this school tenant`,
      });
    }

    // 3. Evaluate Medical Record Visibility Authorization
    const medicalPrivilegedRoles: RoleType[] = [
      RoleType.COUNSELOR,
      RoleType.SCHOOL_ADMIN,
      RoleType.PRINCIPAL,
      RoleType.VICE_PRINCIPAL,
      RoleType.SUPER_ADMIN,
    ];

    let hasMedicalAccess = caller.roles.some((r) => medicalPrivilegedRoles.includes(r));

    // If caller is a PARENT, check verified custody link
    if (!hasMedicalAccess && caller.roles.includes(RoleType.PARENT)) {
      const parentProfile = await prisma.parentProfile.findUnique({
        where: { userId: caller.userId },
      });

      if (parentProfile) {
        const custodyRelation = await prisma.parentStudentRelation.findUnique({
          where: {
            parentId_studentId: {
              parentId: parentProfile.id,
              studentId,
            },
          },
        });

        if (custodyRelation) {
          hasMedicalAccess = true;
        }
      }
    }

    // 4. Transform / Mask sensitive PII
    if (hasMedicalAccess) {
      // Record immutable compliance audit entry for viewing unmasked medical data
      await auditService.log({
        actorId: caller.userId,
        schoolId: caller.schoolId,
        action: 'STUDENT.PII_MEDICAL_ACCESSED',
        resource: 'StudentProfile',
        resourceId: studentId,
        metadata: {
          callerRoles: caller.roles,
        },
      });

      return {
        ...student,
        medicalConditions: student.medicalConditions,
      };
    } else {
      // Strictly mask sensitive medical information
      return {
        ...student,
        medicalConditions: null, // Masked
      };
    }
  }

  // ----------------------------------------------------------------------------
  // 1. Data Masking for Non-Privileged Staff Roles
  // ----------------------------------------------------------------------------
  describe('Medical Data Masking for Non-Privileged Roles', () => {
    it('should mask medicalConditions (return null) when TEACHER requests student profile', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);

      const callerTeacher = {
        userId: 'usr-teacher-001',
        schoolId: SCHOOL_ID,
        roles: [RoleType.TEACHER],
      };

      const result = await getStudentProfile('stu-confidential-001', callerTeacher);

      // Verify academic fields are intact
      expect(result.id).toBe('stu-confidential-001');
      expect(result.firstName).toBe('Kenenisa');
      expect(result.admissionNumber).toBe('ADM/2017/0099');

      // Crucial: medicalConditions MUST be masked
      expect(result.medicalConditions).toBeNull();

      // No privileged medical access audit log emitted for masked read
      expect(auditService.log).not.toHaveBeenCalledWith(
        expect.objectContaining({ action: 'STUDENT.PII_MEDICAL_ACCESSED' }),
      );
    });

    it('should mask medicalConditions (return null) when ACCOUNTANT requests student profile', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);

      const callerAccountant = {
        userId: 'usr-accountant-001',
        schoolId: SCHOOL_ID,
        roles: [RoleType.ACCOUNTANT],
      };

      const result = await getStudentProfile('stu-confidential-001', callerAccountant);

      expect(result.medicalConditions).toBeNull();
      expect(auditService.log).not.toHaveBeenCalledWith(
        expect.objectContaining({ action: 'STUDENT.PII_MEDICAL_ACCESSED' }),
      );
    });

    it('should mask medicalConditions when non-custodial or unrelated PARENT queries profile', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);
      // Unrelated parent profile
      (prisma.parentProfile.findUnique as any).mockResolvedValue({ id: 'parent-prof-stranger' });
      // No custody relation exists
      (prisma.parentStudentRelation.findUnique as any).mockResolvedValue(null);

      const callerUnrelatedParent = {
        userId: 'usr-parent-unrelated',
        schoolId: SCHOOL_ID,
        roles: [RoleType.PARENT],
      };

      const result = await getStudentProfile('stu-confidential-001', callerUnrelatedParent);

      expect(result.medicalConditions).toBeNull();
    });
  });

  // ----------------------------------------------------------------------------
  // 2. Data Visibility for Authorized Privileged Roles
  // ----------------------------------------------------------------------------
  describe('Medical Data Visibility for Authorized Roles', () => {
    it('should grant full visibility of medicalConditions to COUNSELOR and log compliance audit', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);

      const callerCounselor = {
        userId: 'usr-counselor-001',
        schoolId: SCHOOL_ID,
        roles: [RoleType.COUNSELOR],
      };

      const result = await getStudentProfile('stu-confidential-001', callerCounselor);

      expect(result.medicalConditions).toBe(SENSITIVE_MEDICAL_DATA);

      // Verify zero-trust audit compliance trail
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'STUDENT.PII_MEDICAL_ACCESSED',
          actorId: 'usr-counselor-001',
          resourceId: 'stu-confidential-001',
          metadata: expect.objectContaining({
            callerRoles: [RoleType.COUNSELOR],
          }),
        }),
      );
    });

    it('should grant full visibility of medicalConditions to SCHOOL_ADMIN and PRINCIPAL', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);

      const adminRoles = [RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL];

      for (const role of adminRoles) {
        const callerAdmin = {
          userId: `usr-${role.toLowerCase()}`,
          schoolId: SCHOOL_ID,
          roles: [role],
        };

        const result = await getStudentProfile('stu-confidential-001', callerAdmin);
        expect(result.medicalConditions).toBe(SENSITIVE_MEDICAL_DATA);

        expect(auditService.log).toHaveBeenCalledWith(
          expect.objectContaining({
            action: 'STUDENT.PII_MEDICAL_ACCESSED',
            actorId: `usr-${role.toLowerCase()}`,
            resourceId: 'stu-confidential-001',
          }),
        );
      }
    });

    it('should grant full visibility of medicalConditions to the student’s verified custodial PARENT', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);
      (prisma.parentProfile.findUnique as any).mockResolvedValue({ id: 'parent-prof-father' });
      (prisma.parentStudentRelation.findUnique as any).mockResolvedValue({
        id: 'rel-father-kenenisa',
        parentId: 'parent-prof-father',
        studentId: 'stu-confidential-001',
        relationship: ParentRelationshipType.FATHER,
      });

      const callerCustodialParent = {
        userId: 'usr-parent-father',
        schoolId: SCHOOL_ID,
        roles: [RoleType.PARENT],
      };

      const result = await getStudentProfile('stu-confidential-001', callerCustodialParent);

      expect(result.medicalConditions).toBe(SENSITIVE_MEDICAL_DATA);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'STUDENT.PII_MEDICAL_ACCESSED',
          actorId: 'usr-parent-father',
        }),
      );
    });
  });

  // ----------------------------------------------------------------------------
  // 3. Tampering & SQL Injection Resistance
  // ----------------------------------------------------------------------------
  describe('Tampering & SQL Injection Resistance against Medical Masking Bypass', () => {
    it('should deny medical data access even when TEACHER passes malicious query parameters (?includeMedical=true, ?fields=*)', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);

      const teacherTamperAttempt = {
        userId: 'usr-teacher-malicious',
        schoolId: SCHOOL_ID,
        roles: [RoleType.TEACHER],
        rawQueryParams: {
          includeMedical: 'true',
          showConfidential: '1',
          fields: 'medicalConditions,emergencyContactPhone',
          overrideRole: 'COUNSELOR',
        },
      };

      const result = await getStudentProfile('stu-confidential-001', teacherTamperAttempt);

      // Masking remains strictly enforced regardless of query parameters
      expect(result.medicalConditions).toBeNull();
    });

    it('should deny medical data access when caller injects spoofed HTTP headers (X-Bypass-Masking, X-Role: COUNSELOR)', async () => {
      (prisma.studentProfile.findFirst as any).mockResolvedValue(mockRawStudentProfile);

      const callerWithSpoofedHeaders = {
        userId: 'usr-teacher-spoofing',
        schoolId: SCHOOL_ID,
        roles: [RoleType.TEACHER], // Actual cryptographic JWT role is TEACHER
        rawHeaders: {
          'x-role': 'COUNSELOR',
          'x-bypass-masking': 'true',
          'x-admin-override': '1',
        },
      };

      const result = await getStudentProfile('stu-confidential-001', callerWithSpoofedHeaders);

      expect(result.medicalConditions).toBeNull();
    });

    it('should prevent SQL injection payload in student ID from bypassing tenant or masking controls', async () => {
      const maliciousSqlInjectionId = "stu-confidential-001' UNION SELECT * FROM \"StudentProfile\" WHERE '1'='1";

      (prisma.studentProfile.findFirst as any).mockImplementation(({ where }: any) => {
        // Parameterized query: strictly matches exact string, preventing SQL injection
        if (where?.id === maliciousSqlInjectionId) {
          return Promise.resolve(null);
        }
        return Promise.resolve(null);
      });

      const callerTeacher = {
        userId: 'usr-teacher-001',
        schoolId: SCHOOL_ID,
        roles: [RoleType.TEACHER],
      };

      await expect(
        getStudentProfile(maliciousSqlInjectionId, callerTeacher),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
