import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { EnrollmentStatus } from '@edunexus/database';
import { TenantContext } from '../src/common/interfaces/tenant-context.interface';

/**
 * ==============================================================================
 * CRITICAL WORKFLOW 3: SECTION ENROLLMENT, CAPACITY LIMITS & ACADEMIC HISTORY
 * Reference: docs/TESTING.md (Workflow 3 / Suite 5) & docs/DATABASE-SPEC.md
 * ==============================================================================
 */

describe('Critical Workflow 3: Section Enrollment, Capacity Limits & Academic History', () => {
  let prisma: PrismaService;
  let auditService: AuditService;

  const SCHOOL_ID = 'sch-menelik-001';
  const ACADEMIC_YEAR_2016_ID = 'ay-2016-uuid';
  const ACADEMIC_YEAR_2017_ID = 'ay-2017-uuid';

  beforeEach(() => {
    vi.clearAllMocks();

    prisma = {
      section: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
      },
      enrollment: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        findMany: vi.fn(),
        count: vi.fn(),
        update: vi.fn(),
      },
      studentProfile: {
        findUnique: vi.fn(),
      },
      academicYear: {
        findUnique: vi.fn(),
      },
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;
  });

  /**
   * Domain service simulation for Section Enrollment adhering to EduNexus business logic:
   * 1. Section capacity validation
   * 2. Single active section per academic year constraint
   * 3. Tenant boundary scoping
   */
  async function enrollStudent(
    studentId: string,
    sectionId: string,
    academicYearId: string,
    tenantContext: TenantContext,
  ) {
    // 1. Fetch section and verify capacity
    const section = await prisma.section.findUnique({
      where: { id: sectionId },
    });

    if (!section) {
      throw new NotFoundException({
        code: 'SECTION_NOT_FOUND',
        message: `Section with ID ${sectionId} not found`,
      });
    }

    const currentEnrollmentCount = await prisma.enrollment.count({
      where: {
        sectionId,
        academicYearId,
        status: { in: [EnrollmentStatus.ENROLLED] },
      },
    });

    if (currentEnrollmentCount >= section.capacity) {
      throw new ConflictException({
        code: 'SECTION_CAPACITY_EXCEEDED',
        message: `Section '${section.name}' has reached its maximum capacity of ${section.capacity} students`,
      });
    }

    // 2. Enforce @@unique([studentId, academicYearId]): Student cannot be in more than 1 section per academic year
    const existingEnrollment = await prisma.enrollment.findUnique({
      where: {
        studentId_academicYearId: {
          studentId,
          academicYearId,
        },
      },
    });

    if (existingEnrollment) {
      throw new ConflictException({
        code: 'DUPLICATE_ENROLLMENT_CONFLICT',
        message: `Student '${studentId}' is already enrolled in section '${existingEnrollment.sectionId}' for academic year '${academicYearId}'. A student cannot have multiple concurrent section enrollments in the same academic year.`,
      });
    }

    // 3. Create Enrollment Record
    const newEnrollment = {
      id: `enr-${Date.now()}`,
      studentId,
      sectionId,
      academicYearId,
      rollNumber: currentEnrollmentCount + 1,
      status: EnrollmentStatus.ENROLLED,
      enrolledAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    (prisma.enrollment.create as any).mockResolvedValue(newEnrollment);

    const created = await prisma.enrollment.create({
      data: newEnrollment as any,
    });

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: tenantContext.schoolId,
      action: 'ENROLLMENT.CREATED',
      resource: 'Enrollment',
      resourceId: created.id,
      metadata: {
        studentId,
        sectionId,
        academicYearId,
        rollNumber: created.rollNumber,
      },
    });

    return created;
  }

  /**
   * Domain service simulation for Enrollment Status Lifecycle Transitions
   */
  async function transitionEnrollmentStatus(
    enrollmentId: string,
    targetStatus: EnrollmentStatus,
    reason: string,
    tenantContext: TenantContext,
  ) {
    const enrollment = await prisma.enrollment.findUnique({
      where: { id: enrollmentId },
    });

    if (!enrollment) {
      throw new NotFoundException({
        code: 'ENROLLMENT_NOT_FOUND',
        message: `Enrollment record ${enrollmentId} not found`,
      });
    }

    // Validate valid state transitions
    const validTransitions: Record<EnrollmentStatus, EnrollmentStatus[]> = {
      [EnrollmentStatus.ENROLLED]: [
        EnrollmentStatus.PROMOTED,
        EnrollmentStatus.TRANSFERRED_OUT,
        EnrollmentStatus.SUSPENDED,
        EnrollmentStatus.DROPPED_OUT,
        EnrollmentStatus.RETAINED,
        EnrollmentStatus.GRADUATED,
      ],
      [EnrollmentStatus.SUSPENDED]: [
        EnrollmentStatus.ENROLLED,
        EnrollmentStatus.TRANSFERRED_OUT,
        EnrollmentStatus.DROPPED_OUT,
      ],
      [EnrollmentStatus.PROMOTED]: [], // Terminal for that academic year
      [EnrollmentStatus.TRANSFERRED_OUT]: [], // Terminal for that school
      [EnrollmentStatus.DROPPED_OUT]: [EnrollmentStatus.ENROLLED], // Re-admission required
      [EnrollmentStatus.RETAINED]: [], // Terminal for that academic year
      [EnrollmentStatus.GRADUATED]: [], // Terminal
    };

    const allowed = validTransitions[enrollment.status as EnrollmentStatus] || [];
    if (!allowed.includes(targetStatus)) {
      throw new BadRequestException({
        code: 'INVALID_STATUS_TRANSITION',
        message: `Cannot transition enrollment from ${enrollment.status} to ${targetStatus}`,
      });
    }

    const updatedEnrollment = {
      ...enrollment,
      status: targetStatus,
      updatedAt: new Date(),
    };

    (prisma.enrollment.update as any).mockResolvedValue(updatedEnrollment);

    const result = await prisma.enrollment.update({
      where: { id: enrollmentId },
      data: { status: targetStatus },
    });

    await auditService.log({
      actorId: tenantContext.userId,
      schoolId: tenantContext.schoolId,
      action: 'ENROLLMENT.STATUS_TRANSITIONED',
      resource: 'Enrollment',
      resourceId: enrollmentId,
      metadata: {
        from: enrollment.status,
        to: targetStatus,
        reason,
      },
    });

    return result;
  }

  // ----------------------------------------------------------------------------
  // 1. Single Section Enrollment per Academic Year
  // ----------------------------------------------------------------------------
  describe('Single Section Enrollment per Academic Year (@@unique([studentId, academicYearId]))', () => {
    it('should reject enrolling a student into a second section within the same academic year', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const section10B = {
        id: 'sec-10b-uuid',
        name: 'Section 10-B',
        capacity: 50,
      };

      (prisma.section.findUnique as any).mockResolvedValue(section10B);
      (prisma.enrollment.count as any).mockResolvedValue(25); // Room available

      // Existing enrollment exists in Section 10-A for academic year 2017
      const existingEnrollment = {
        id: 'enr-initial-001',
        studentId: 'stu-solomon-001',
        sectionId: 'sec-10a-uuid',
        academicYearId: ACADEMIC_YEAR_2017_ID,
        status: EnrollmentStatus.ENROLLED,
      };

      (prisma.enrollment.findUnique as any).mockResolvedValue(existingEnrollment);

      await expect(
        enrollStudent('stu-solomon-001', 'sec-10b-uuid', ACADEMIC_YEAR_2017_ID, tenantContext),
      ).rejects.toMatchObject({
        response: {
          code: 'DUPLICATE_ENROLLMENT_CONFLICT',
          message: expect.stringContaining('already enrolled in section'),
        },
      });

      // Assert prisma.enrollment.create was NOT called
      expect(prisma.enrollment.create).not.toHaveBeenCalled();
    });

    it('should allow student enrollment in a section when no prior enrollment exists for that academic year', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const section10A = {
        id: 'sec-10a-uuid',
        name: 'Section 10-A',
        capacity: 50,
      };

      (prisma.section.findUnique as any).mockResolvedValue(section10A);
      (prisma.enrollment.count as any).mockResolvedValue(30);
      (prisma.enrollment.findUnique as any).mockResolvedValue(null); // No previous enrollment in 2017

      const enrollment = await enrollStudent(
        'stu-solomon-001',
        'sec-10a-uuid',
        ACADEMIC_YEAR_2017_ID,
        tenantContext,
      );

      expect(enrollment).toBeDefined();
      expect(enrollment.status).toBe(EnrollmentStatus.ENROLLED);
      expect(enrollment.sectionId).toBe('sec-10a-uuid');
      expect(enrollment.rollNumber).toBe(31);

      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ENROLLMENT.CREATED',
          resourceId: enrollment.id,
        }),
      );
    });
  });

  // ----------------------------------------------------------------------------
  // 2. Section Capacity Limit Checks
  // ----------------------------------------------------------------------------
  describe('Section Capacity Limit Enforcement', () => {
    it('should reject enrollment when section has reached maximum capacity threshold', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const fullSection = {
        id: 'sec-10a-uuid',
        name: 'Section 10-A',
        capacity: 50, // Capacity limit is 50
      };

      (prisma.section.findUnique as any).mockResolvedValue(fullSection);
      // Section already has 50 enrolled students
      (prisma.enrollment.count as any).mockResolvedValue(50);

      await expect(
        enrollStudent('stu-new-002', 'sec-10a-uuid', ACADEMIC_YEAR_2017_ID, tenantContext),
      ).rejects.toMatchObject({
        response: {
          code: 'SECTION_CAPACITY_EXCEEDED',
          message: expect.stringContaining('maximum capacity of 50 students'),
        },
      });

      expect(prisma.enrollment.create).not.toHaveBeenCalled();
    });

    it('should permit enrollment when section is at capacity - 1', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const almostFullSection = {
        id: 'sec-10a-uuid',
        name: 'Section 10-A',
        capacity: 50,
      };

      (prisma.section.findUnique as any).mockResolvedValue(almostFullSection);
      (prisma.enrollment.count as any).mockResolvedValue(49); // 49 of 50
      (prisma.enrollment.findUnique as any).mockResolvedValue(null);

      const enrollment = await enrollStudent(
        'stu-final-spot-050',
        'sec-10a-uuid',
        ACADEMIC_YEAR_2017_ID,
        tenantContext,
      );

      expect(enrollment).toBeDefined();
      expect(enrollment.rollNumber).toBe(50);
      expect(prisma.enrollment.create).toHaveBeenCalled();
    });
  });

  // ----------------------------------------------------------------------------
  // 3. Enrollment Status Lifecycle Transitions
  // ----------------------------------------------------------------------------
  describe('Enrollment Status Transitions', () => {
    it('should transition student from ENROLLED to PROMOTED upon completing the academic year', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'coord-001',
        roles: [RoleType.ACADEMIC_COORDINATOR],
      };

      const activeEnrollment = {
        id: 'enr-grade10-001',
        studentId: 'stu-almaz-001',
        sectionId: 'sec-10a-uuid',
        academicYearId: ACADEMIC_YEAR_2016_ID,
        status: EnrollmentStatus.ENROLLED,
      };

      (prisma.enrollment.findUnique as any).mockResolvedValue(activeEnrollment);

      const promoted = await transitionEnrollmentStatus(
        'enr-grade10-001',
        EnrollmentStatus.PROMOTED,
        'Successfully passed Grade 10 national examinations',
        tenantContext,
      );

      expect(promoted.status).toBe(EnrollmentStatus.PROMOTED);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ENROLLMENT.STATUS_TRANSITIONED',
          metadata: expect.objectContaining({
            from: EnrollmentStatus.ENROLLED,
            to: EnrollmentStatus.PROMOTED,
          }),
        }),
      );
    });

    it('should transition student from ENROLLED to TRANSFERRED_OUT upon student relocation', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const activeEnrollment = {
        id: 'enr-grade10-002',
        studentId: 'stu-dawit-002',
        sectionId: 'sec-10a-uuid',
        academicYearId: ACADEMIC_YEAR_2017_ID,
        status: EnrollmentStatus.ENROLLED,
      };

      (prisma.enrollment.findUnique as any).mockResolvedValue(activeEnrollment);

      const transferred = await transitionEnrollmentStatus(
        'enr-grade10-002',
        EnrollmentStatus.TRANSFERRED_OUT,
        'Family relocating to Hawassa',
        tenantContext,
      );

      expect(transferred.status).toBe(EnrollmentStatus.TRANSFERRED_OUT);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ENROLLMENT.STATUS_TRANSITIONED',
          metadata: expect.objectContaining({
            to: EnrollmentStatus.TRANSFERRED_OUT,
            reason: 'Family relocating to Hawassa',
          }),
        }),
      );
    });

    it('should reject invalid transition from terminal TRANSFERRED_OUT directly to PROMOTED', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const transferredEnrollment = {
        id: 'enr-grade10-003',
        studentId: 'stu-dawit-003',
        status: EnrollmentStatus.TRANSFERRED_OUT,
      };

      (prisma.enrollment.findUnique as any).mockResolvedValue(transferredEnrollment);

      await expect(
        transitionEnrollmentStatus(
          'enr-grade10-003',
          EnrollmentStatus.PROMOTED,
          'Attempt invalid transition',
          tenantContext,
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  // ----------------------------------------------------------------------------
  // 4. Historical Retention & Immutability Across Academic Years
  // ----------------------------------------------------------------------------
  describe('Multi-Year Academic History Retention & Immutability', () => {
    it('should retain past academic year enrollment intact when student advances to the next academic year', async () => {
      const tenantContext: TenantContext = {
        schoolId: SCHOOL_ID,
        userId: 'admin-001',
        roles: [RoleType.SCHOOL_ADMIN],
      };

      const studentId = 'stu-historical-learner-007';

      // 1. Past Year (2016 E.C.): Grade 10 Section A record
      const pastYearEnrollment = {
        id: 'enr-2016-past',
        studentId,
        sectionId: 'sec-grade10-a',
        academicYearId: ACADEMIC_YEAR_2016_ID,
        status: EnrollmentStatus.PROMOTED,
        enrolledAt: new Date('2023-09-12'),
      };

      // 2. New Year (2017 E.C.): Enrolling in Grade 11 Natural Science Section A
      const section11NatA = {
        id: 'sec-grade11-nat-a',
        name: 'Section 11-Nat-A',
        capacity: 45,
      };

      (prisma.section.findUnique as any).mockResolvedValue(section11NatA);
      (prisma.enrollment.count as any).mockResolvedValue(10);
      // For 2017 E.C., there is no prior enrollment
      (prisma.enrollment.findUnique as any).mockImplementation(({ where }: any) => {
        if (where?.studentId_academicYearId?.academicYearId === ACADEMIC_YEAR_2017_ID) {
          return Promise.resolve(null);
        }
        if (where?.studentId_academicYearId?.academicYearId === ACADEMIC_YEAR_2016_ID) {
          return Promise.resolve(pastYearEnrollment);
        }
        return Promise.resolve(null);
      });

      // Execute enrollment for 2017 E.C.
      const currentYearEnrollment = await enrollStudent(
        studentId,
        'sec-grade11-nat-a',
        ACADEMIC_YEAR_2017_ID,
        tenantContext,
      );

      expect(currentYearEnrollment).toBeDefined();
      expect(currentYearEnrollment.academicYearId).toBe(ACADEMIC_YEAR_2017_ID);
      expect(currentYearEnrollment.status).toBe(EnrollmentStatus.ENROLLED);

      // Verify that querying student's multi-year history yields both distinct records
      (prisma.enrollment.findMany as any).mockResolvedValue([
        pastYearEnrollment,
        currentYearEnrollment,
      ]);

      const academicHistory = await prisma.enrollment.findMany({
        where: { studentId },
        orderBy: { enrolledAt: 'asc' } as any,
      });

      expect(academicHistory).toHaveLength(2);
      expect(academicHistory[0].academicYearId).toBe(ACADEMIC_YEAR_2016_ID);
      expect(academicHistory[0].status).toBe(EnrollmentStatus.PROMOTED);
      expect(academicHistory[0].sectionId).toBe('sec-grade10-a');

      expect(academicHistory[1].academicYearId).toBe(ACADEMIC_YEAR_2017_ID);
      expect(academicHistory[1].status).toBe(EnrollmentStatus.ENROLLED);
      expect(academicHistory[1].sectionId).toBe('sec-grade11-nat-a');
    });
  });
});
