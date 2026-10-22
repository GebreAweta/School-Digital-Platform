import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { AssessmentsService } from '../src/modules/assessments/assessments.service';
import { PrismaService } from '../src/modules/prisma/prisma.service';
import { AuditService } from '../src/modules/audit/audit.service';
import { AssessmentType, Prisma } from '@edunexus/database';
import { RoleType } from '@edunexus/shared';

describe('AssessmentsService', () => {
  let service: AssessmentsService;
  let prisma: PrismaService;
  let auditService: AuditService;

  const mockCaller = {
    userId: 'usr-teacher-1',
    schoolId: 'sch-001',
    roles: [RoleType.TEACHER],
  };

  beforeEach(() => {
    prisma = {
      section: {
        findUnique: vi.fn(),
      },
      subject: {
        findUnique: vi.fn(),
      },
      term: {
        findUnique: vi.fn(),
      },
      assessment: {
        create: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        findMany: vi.fn(),
        count: vi.fn(),
      },
      studentMark: {
        upsert: vi.fn(),
      },
      $transaction: vi.fn(),
    } as unknown as PrismaService;

    auditService = {
      log: vi.fn().mockResolvedValue(undefined),
    } as unknown as AuditService;

    service = new AssessmentsService(prisma, auditService);
  });

  describe('create', () => {
    it('should create an assessment and record audit log', async () => {
      (prisma.section.findUnique as any).mockResolvedValue({
        id: 'sec-1',
        gradeLevel: { schoolId: 'sch-001' },
      });
      (prisma.subject.findUnique as any).mockResolvedValue({ id: 'subj-1' });
      (prisma.term.findUnique as any).mockResolvedValue({ id: 'term-1' });

      (prisma.assessment.create as any).mockResolvedValue({
        id: 'asm-1',
        title: 'Physics Homework 1',
        type: AssessmentType.HOMEWORK,
        maxScore: new Prisma.Decimal(20),
        weightPct: new Prisma.Decimal(10),
      });

      const res = await service.create(
        {
          termId: 'term-1',
          subjectId: 'subj-1',
          sectionId: 'sec-1',
          title: 'Physics Homework 1',
          type: AssessmentType.HOMEWORK,
          maxScore: 20,
          weightPct: 10,
        },
        mockCaller,
      );

      expect(res.id).toBe('asm-1');
      expect(prisma.assessment.create).toHaveBeenCalled();
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'ASSESSMENT.CREATED' }),
      );
    });
  });

  describe('enterMarks', () => {
    it('should record student marks within maxScore limit', async () => {
      (prisma.assessment.findUnique as any).mockResolvedValue({
        id: 'asm-1',
        maxScore: new Prisma.Decimal(20.0),
        isLocked: false,
        section: { gradeLevel: { schoolId: 'sch-001' } },
      });
      (prisma.$transaction as any).mockResolvedValue([{ id: 'mark-1' }, { id: 'mark-2' }]);

      const res = await service.enterMarks(
        'asm-1',
        {
          marks: [
            { studentId: 'stu-1', scoreObtained: 18.5, remarks: 'Great work' },
            { studentId: 'stu-2', scoreObtained: 15.0 },
          ],
        },
        mockCaller,
      );

      expect(res.updatedCount).toBe(2);
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'ASSESSMENT.MARKS_ENTERED' }),
      );
    });

    it('should reject when score exceeds maxScore with BadRequestException', async () => {
      (prisma.assessment.findUnique as any).mockResolvedValue({
        id: 'asm-1',
        maxScore: new Prisma.Decimal(20.0),
        isLocked: false,
        section: { gradeLevel: { schoolId: 'sch-001' } },
      });

      await expect(
        service.enterMarks(
          'asm-1',
          {
            marks: [{ studentId: 'stu-1', scoreObtained: 25.0 }], // Exceeds 20.0
          },
          mockCaller,
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject negative score with BadRequestException', async () => {
      (prisma.assessment.findUnique as any).mockResolvedValue({
        id: 'asm-1',
        maxScore: new Prisma.Decimal(20.0),
        isLocked: false,
        section: { gradeLevel: { schoolId: 'sch-001' } },
      });

      await expect(
        service.enterMarks(
          'asm-1',
          {
            marks: [{ studentId: 'stu-1', scoreObtained: -5.0 }],
          },
          mockCaller,
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject marks modification if assessment is locked with ForbiddenException', async () => {
      (prisma.assessment.findUnique as any).mockResolvedValue({
        id: 'asm-1',
        maxScore: new Prisma.Decimal(20.0),
        isLocked: true, // Locked!
        section: { gradeLevel: { schoolId: 'sch-001' } },
      });

      await expect(
        service.enterMarks(
          'asm-1',
          {
            marks: [{ studentId: 'stu-1', scoreObtained: 15.0 }],
          },
          mockCaller,
        ),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('setLockStatus', () => {
    it('should lock an assessment and record audit log', async () => {
      (prisma.assessment.findUnique as any).mockResolvedValue({
        id: 'asm-1',
        section: { gradeLevel: { schoolId: 'sch-001' } },
      });
      (prisma.assessment.update as any).mockResolvedValue({
        id: 'asm-1',
        isLocked: true,
      });

      const updated = await service.setLockStatus('asm-1', { isLocked: true }, mockCaller);

      expect(updated.isLocked).toBe(true);
      expect(prisma.assessment.update).toHaveBeenCalledWith({
        where: { id: 'asm-1' },
        data: { isLocked: true },
      });
      expect(auditService.log).toHaveBeenCalledWith(
        expect.objectContaining({ action: 'ASSESSMENT.LOCKED' }),
      );
    });
  });
});
