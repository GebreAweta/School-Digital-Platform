import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { RoleType } from '@edunexus/shared';
import { Prisma } from '@edunexus/database';
import {
  CreateAssessmentDto,
  EnterMarksDto,
  LockAssessmentDto,
  QueryAssessmentsDto,
} from './dtos';

export interface CallerContext {
  userId: string;
  schoolId?: string;
  roles: RoleType[];
}

@Injectable()
export class AssessmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  /**
   * Creates an Assessment (Quiz, Homework, Mid-Exam, Project, Final Exam) for a Section & Subject.
   */
  async create(dto: CreateAssessmentDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    // 1. Verify section
    const section = await this.prisma.section.findUnique({
      where: { id: dto.sectionId },
      include: { gradeLevel: true },
    });
    if (!section) {
      throw new NotFoundException({
        code: 'SECTION_NOT_FOUND',
        message: `Section ${dto.sectionId} not found`,
      });
    }
    if (!isSuperAdmin && caller.schoolId && section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Section does not belong to caller school',
      });
    }

    // 2. Verify subject
    const subject = await this.prisma.subject.findUnique({
      where: { id: dto.subjectId },
    });
    if (!subject) {
      throw new NotFoundException({
        code: 'SUBJECT_NOT_FOUND',
        message: `Subject ${dto.subjectId} not found`,
      });
    }

    // 3. Verify term
    const term = await this.prisma.term.findUnique({
      where: { id: dto.termId },
      include: { academicYear: true },
    });
    if (!term) {
      throw new NotFoundException({
        code: 'TERM_NOT_FOUND',
        message: `Term ${dto.termId} not found`,
      });
    }

    const assessment = await this.prisma.assessment.create({
      data: {
        termId: dto.termId,
        subjectId: dto.subjectId,
        sectionId: dto.sectionId,
        title: dto.title.trim(),
        type: dto.type,
        maxScore: new Prisma.Decimal(dto.maxScore),
        weightPct: new Prisma.Decimal(dto.weightPct),
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      },
      include: {
        subject: true,
        section: true,
        term: true,
      },
    });

    await this.auditService.log({
      schoolId: section.gradeLevel.schoolId,
      actorId: caller.userId,
      action: 'ASSESSMENT.CREATED',
      resource: 'Assessment',
      resourceId: assessment.id,
      metadata: {
        title: dto.title,
        type: dto.type,
        maxScore: dto.maxScore,
        sectionId: dto.sectionId,
        subjectId: dto.subjectId,
      },
    });

    return assessment;
  }

  /**
   * Enters or updates marks for students in a specific assessment.
   * STRICTLY ENFORCES:
   * 1. scoreObtained <= assessment.maxScore
   * 2. scoreObtained >= 0
   * 3. Cannot enter marks if assessment is locked
   */
  async enterMarks(assessmentId: string, dto: EnterMarksDto, caller: CallerContext) {
    const assessment = await this.prisma.assessment.findUnique({
      where: { id: assessmentId },
      include: {
        section: {
          include: { gradeLevel: true },
        },
      },
    });

    if (!assessment) {
      throw new NotFoundException({
        code: 'ASSESSMENT_NOT_FOUND',
        message: `Assessment ${assessmentId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && assessment.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Assessment does not belong to caller school tenant',
      });
    }

    // Check if assessment is locked
    if (assessment.isLocked) {
      throw new ForbiddenException({
        code: 'ASSESSMENT_LOCKED',
        message: 'Assessment is locked. Marks cannot be modified without administrator unlock',
      });
    }

    const maxScoreNum = Number(assessment.maxScore);

    // Validate all scores before executing transaction
    for (const item of dto.marks) {
      if (item.scoreObtained < 0) {
        throw new BadRequestException({
          code: 'SCORE_NEGATIVE_NOT_ALLOWED',
          message: `Score for student ${item.studentId} cannot be negative`,
        });
      }
      if (item.scoreObtained > maxScoreNum) {
        throw new BadRequestException({
          code: 'SCORE_EXCEEDS_MAX',
          message: `Score ${item.scoreObtained} for student ${item.studentId} exceeds maximum assessment score of ${maxScoreNum}`,
        });
      }
    }

    // Execute bulk upsert in atomic transaction
    const upsertPromises = dto.marks.map((item) =>
      this.prisma.studentMark.upsert({
        where: {
          assessmentId_studentId: {
            assessmentId,
            studentId: item.studentId,
          },
        },
        update: {
          scoreObtained: new Prisma.Decimal(item.scoreObtained),
          remarks: item.remarks,
          enteredByUserId: caller.userId,
        },
        create: {
          assessmentId,
          studentId: item.studentId,
          scoreObtained: new Prisma.Decimal(item.scoreObtained),
          remarks: item.remarks,
          enteredByUserId: caller.userId,
        },
      }),
    );

    const savedMarks = await this.prisma.$transaction(upsertPromises);

    await this.auditService.log({
      schoolId: assessment.section.gradeLevel.schoolId,
      actorId: caller.userId,
      action: 'ASSESSMENT.MARKS_ENTERED',
      resource: 'Assessment',
      resourceId: assessmentId,
      metadata: {
        assessmentId,
        marksCount: savedMarks.length,
      },
    });

    return {
      success: true,
      assessmentId,
      updatedCount: savedMarks.length,
    };
  }

  /**
   * Locks or unlocks an assessment (preventing further edits).
   */
  async setLockStatus(assessmentId: string, dto: LockAssessmentDto, caller: CallerContext) {
    const assessment = await this.prisma.assessment.findUnique({
      where: { id: assessmentId },
      include: {
        section: {
          include: { gradeLevel: true },
        },
      },
    });

    if (!assessment) {
      throw new NotFoundException({
        code: 'ASSESSMENT_NOT_FOUND',
        message: `Assessment ${assessmentId} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && assessment.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Assessment does not belong to caller school',
      });
    }

    const updated = await this.prisma.assessment.update({
      where: { id: assessmentId },
      data: { isLocked: dto.isLocked },
    });

    await this.auditService.log({
      schoolId: assessment.section.gradeLevel.schoolId,
      actorId: caller.userId,
      action: dto.isLocked ? 'ASSESSMENT.LOCKED' : 'ASSESSMENT.UNLOCKED',
      resource: 'Assessment',
      resourceId: assessmentId,
      metadata: { isLocked: dto.isLocked },
    });

    return updated;
  }

  /**
   * Retrieves single assessment with student marks.
   */
  async findById(id: string, caller: CallerContext) {
    const assessment = await this.prisma.assessment.findUnique({
      where: { id },
      include: {
        subject: true,
        section: {
          include: { gradeLevel: true },
        },
        term: true,
        studentMarks: {
          include: {
            student: {
              select: {
                id: true,
                admissionNumber: true,
                firstName: true,
                fatherName: true,
                grandfatherName: true,
                photoUrl: true,
              },
            },
          },
          orderBy: {
            student: {
              admissionNumber: 'asc',
            },
          },
        },
      },
    });

    if (!assessment) {
      throw new NotFoundException({
        code: 'ASSESSMENT_NOT_FOUND',
        message: `Assessment ${id} not found`,
      });
    }

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    if (!isSuperAdmin && caller.schoolId && assessment.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Assessment does not belong to caller school',
      });
    }

    return assessment;
  }

  /**
   * Lists assessments with filtering by section, subject, term, or assessment type.
   */
  async findAll(query: QueryAssessmentsDto, caller: CallerContext) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const schoolId = caller.schoolId;

    const where: Prisma.AssessmentWhereInput = {
      section: {
        gradeLevel: {
          ...(schoolId && !isSuperAdmin ? { schoolId } : {}),
        },
        ...(query.sectionId ? { id: query.sectionId } : {}),
      },
      ...(query.subjectId ? { subjectId: query.subjectId } : {}),
      ...(query.termId ? { termId: query.termId } : {}),
      ...(query.type ? { type: query.type } : {}),
    };

    const [assessments, total] = await Promise.all([
      this.prisma.assessment.findMany({
        where,
        skip,
        take: limit,
        include: {
          subject: true,
          section: {
            include: { gradeLevel: true },
          },
          term: true,
          _count: {
            select: { studentMarks: true },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.assessment.count({ where }),
    ]);

    return {
      data: assessments,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
