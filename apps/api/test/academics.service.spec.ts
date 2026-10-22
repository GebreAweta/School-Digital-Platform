import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { AcademicsService } from '../src/modules/academics/academics.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { AcademicStream, EnrollmentStatus } from '@edunexus/database';

describe('AcademicsService', () => {
  let academicsService: AcademicsService;
  let prisma: PrismaService;
  let auditService: AuditService;

  beforeEach(() => {
    prisma = {
      gradeLevel: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      section: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      campus: {
        findUnique: vi.fn(),
      },
      subject: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      studentProfile: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
      },
      academicYear: {
        findUnique: vi.fn(),
      },
      enrollment: {
        findUnique: vi.fn(),
        create: vi.fn(),
        upsert: vi.fn(),
        updateMany: vi.fn(),
      },
      teacherProfile: {
        findUnique: vi.fn(),
      },
      $transaction: vi.fn((callback) => callback(prisma)),
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn(),
    } as unknown as AuditService;

    academicsService = new AcademicsService(prisma, auditService);
  });

  describe('gradeLevels', () => {
    it('should list grade levels for caller school', async () => {
      const mockGradeLevels = [
        { id: 'grd-9', levelNumber: 9, stream: AcademicStream.GENERAL, name: 'Grade 9' },
        { id: 'grd-10', levelNumber: 10, stream: AcademicStream.GENERAL, name: 'Grade 10' },
      ];

      (prisma.gradeLevel.findMany as any).mockResolvedValue(mockGradeLevels);

      const result = await academicsService.getGradeLevels({
        userId: 'admin-1',
        schoolId: 'sch-001',
        roles: [RoleType.SCHOOL_ADMIN],
      });

      expect(result).toHaveLength(2);
      expect(prisma.gradeLevel.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { schoolId: 'sch-001' },
          orderBy: [{ levelNumber: 'asc' }, { stream: 'asc' }],
        }),
      );
    });

    it('should create grade level and log GRADE_LEVEL.CREATE', async () => {
      (prisma.gradeLevel.findUnique as any).mockResolvedValue(null);
      (prisma.gradeLevel.create as any).mockResolvedValue({
        id: 'grd-11-nat',
        schoolId: 'sch-001',
        levelNumber: 11,
        stream: AcademicStream.NATURAL_SCIENCE,
        name: 'Grade 11 Natural Science',
      });

      const result = await academicsService.createGradeLevel(
        {
          levelNumber: 11,
          stream: AcademicStream.NATURAL_SCIENCE,
          name: 'Grade 11 Natural Science',
        },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.id).toBe('grd-11-nat');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'GRADE_LEVEL.CREATE',
          resource: 'GradeLevel',
        }),
      );
    });

    it('should throw ConflictException if grade level with same stream already exists', async () => {
      (prisma.gradeLevel.findUnique as any).mockResolvedValue({ id: 'existing' });

      await expect(
        academicsService.createGradeLevel(
          { levelNumber: 10, name: 'Grade 10' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('sections', () => {
    it('should create a section and verify campus and gradeLevel belong to school', async () => {
      (prisma.campus.findUnique as any).mockResolvedValue({
        id: 'cmp-1',
        schoolId: 'sch-001',
      });
      (prisma.gradeLevel.findUnique as any).mockResolvedValue({
        id: 'grd-1',
        schoolId: 'sch-001',
      });
      (prisma.section.findUnique as any).mockResolvedValue(null);
      (prisma.section.create as any).mockResolvedValue({
        id: 'sec-new',
        name: 'Section 10-A',
        capacity: 50,
      });

      const result = await academicsService.createSection(
        {
          campusId: 'cmp-1',
          gradeLevelId: 'grd-1',
          name: 'Section 10-A',
          capacity: 50,
        },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.id).toBe('sec-new');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'SECTION.CREATE',
          resource: 'Section',
        }),
      );
    });

    it('should throw ForbiddenException if campus belongs to a different school', async () => {
      (prisma.campus.findUnique as any).mockResolvedValue({
        id: 'cmp-foreign',
        schoolId: 'sch-other',
      });

      await expect(
        academicsService.createSection(
          { campusId: 'cmp-foreign', gradeLevelId: 'grd-1', name: '10-A' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('subjects', () => {
    it('should create a subject with uppercase code and log SUBJECT.CREATE', async () => {
      (prisma.gradeLevel.findUnique as any).mockResolvedValue({
        id: 'grd-1',
        schoolId: 'sch-001',
      });
      (prisma.subject.findUnique as any).mockResolvedValue(null);
      (prisma.subject.create as any).mockResolvedValue({
        id: 'sub-new',
        code: 'PHY-10',
        name: 'Physics',
      });

      const result = await academicsService.createSubject(
        {
          gradeLevelId: 'grd-1',
          code: 'phy-10',
          name: 'Physics',
          periodsPerWeek: 4,
        },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.code).toBe('PHY-10');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'SUBJECT.CREATE',
          resource: 'Subject',
        }),
      );
    });

    it('should throw ConflictException if subject code already exists in school', async () => {
      (prisma.gradeLevel.findUnique as any).mockResolvedValue({
        id: 'grd-1',
        schoolId: 'sch-001',
      });
      (prisma.subject.findUnique as any).mockResolvedValue({ id: 'existing' });

      await expect(
        academicsService.createSubject(
          { gradeLevelId: 'grd-1', code: 'PHY-10', name: 'Physics' },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('enrollments', () => {
    const enrollDto = {
      studentId: 'stu-1',
      academicYearId: 'ay-2017',
      sectionId: 'sec-1',
      rollNumber: 12,
    };

    it('should enroll student into section and log ENROLLMENT.CREATE', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-1',
        admissionNumber: 'ADM/2017/001',
        user: { schoolId: 'sch-001' },
      });
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-2017',
        name: '2017 E.C.',
        schoolId: 'sch-001',
      });
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        name: 'Section 10-A',
        capacity: 50,
        campus: { schoolId: 'sch-001' },
        _count: { enrollments: 30 },
      });
      (prisma.enrollment.findUnique as any).mockResolvedValue(null);
      (prisma.enrollment.create as any).mockResolvedValue({
        id: 'enr-created',
        ...enrollDto,
        status: EnrollmentStatus.ENROLLED,
      });

      const result = await academicsService.enrollStudent(
        enrollDto,
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.id).toBe('enr-created');
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ENROLLMENT.CREATE',
          resource: 'Enrollment',
        }),
      );
    });

    it('should throw BadRequestException if section has reached capacity', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-1',
        user: { schoolId: 'sch-001' },
      });
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-2017',
        schoolId: 'sch-001',
      });
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        name: 'Full Section',
        capacity: 50,
        campus: { schoolId: 'sch-001' },
        _count: { enrollments: 50 }, // Section is full!
      });

      await expect(
        academicsService.enrollStudent(enrollDto, {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw ConflictException if student is already enrolled in the academic year', async () => {
      (prisma.studentProfile.findUnique as any).mockResolvedValue({
        id: 'stu-1',
        admissionNumber: 'ADM/2017/001',
        user: { schoolId: 'sch-001' },
      });
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-2017',
        name: '2017 E.C.',
        schoolId: 'sch-001',
      });
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        name: 'Section 10-A',
        capacity: 50,
        campus: { schoolId: 'sch-001' },
        _count: { enrollments: 10 },
      });
      (prisma.enrollment.findUnique as any).mockResolvedValue({ id: 'existing-enr' }); // Already enrolled!

      await expect(
        academicsService.enrollStudent(enrollDto, {
          userId: 'admin-1',
          schoolId: 'sch-001',
          roles: [RoleType.SCHOOL_ADMIN],
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('batchPromote', () => {
    it('should batch promote students and log ENROLLMENT.BATCH_PROMOTE', async () => {
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-2018',
        schoolId: 'sch-001',
      });
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-11a',
        name: '11-A',
        capacity: 50,
        campus: { schoolId: 'sch-001' },
        _count: { enrollments: 20 },
      });
      (prisma.studentProfile.findMany as any).mockResolvedValue([
        { id: 'stu-1' },
        { id: 'stu-2' },
      ]);
      (prisma.enrollment.updateMany as any).mockResolvedValue({ count: 2 });
      (prisma.enrollment.upsert as any).mockResolvedValue({ id: 'enr-new' });

      const result = await academicsService.batchPromote(
        {
          studentIds: ['stu-1', 'stu-2'],
          targetAcademicYearId: 'ay-2018',
          targetSectionId: 'sec-11a',
        },
        { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
      );

      expect(result.promotedCount).toBe(2);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'ENROLLMENT.BATCH_PROMOTE',
          resource: 'Enrollment',
        }),
      );
    });

    it('should throw BadRequestException if student list exceeds remaining section capacity', async () => {
      (prisma.academicYear.findUnique as any).mockResolvedValue({
        id: 'ay-2018',
        schoolId: 'sch-001',
      });
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-11a',
        capacity: 50,
        campus: { schoolId: 'sch-001' },
        _count: { enrollments: 49 }, // only 1 seat left
      });

      await expect(
        academicsService.batchPromote(
          {
            studentIds: ['stu-1', 'stu-2', 'stu-3'], // 3 students won't fit
            targetAcademicYearId: 'ay-2018',
            targetSectionId: 'sec-11a',
          },
          { userId: 'admin-1', schoolId: 'sch-001', roles: [RoleType.SCHOOL_ADMIN] },
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
