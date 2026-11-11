import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import {
  RoleType,
  DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE,
  GradingScaleConfig,
} from '@edunexus/shared';
import { Prisma } from '@edunexus/database';
import {
  CreateAssessmentDto,
  EnterMarksDto,
  LockAssessmentDto,
  QueryAssessmentsDto,
  UpdateGradingScaleDto,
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
   * Retrieves the active configurable grading scale for the caller's school tenant.
   * Falls back to the Ministry of Education standard secondary scale if unset.
   */
  async getGradingScale(caller: CallerContext): Promise<GradingScaleConfig> {
    const schoolId = caller.schoolId;
    if (!schoolId) {
      return DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE;
    }

    const school = await this.prisma.school.findUnique({
      where: { id: schoolId },
      select: { settings: true },
    });

    const settings = (school?.settings as Record<string, any>) || {};
    if (settings.gradingScale && typeof settings.gradingScale === 'object') {
      return settings.gradingScale as GradingScaleConfig;
    }

    return DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE;
  }

  /**
   * Updates and persists the school's configurable grading scale & assessment weights.
   * Stored canonically in School.settings without hardcoded business rules.
   */
  async updateGradingScale(
    dto: UpdateGradingScaleDto,
    caller: CallerContext,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<GradingScaleConfig> {
    const schoolId = caller.schoolId;
    if (!schoolId) {
      throw new BadRequestException('Caller must belong to a valid school tenant context');
    }

    const school = await this.prisma.school.findUnique({
      where: { id: schoolId },
      select: { settings: true },
    });

    if (!school) {
      throw new NotFoundException(`School '${schoolId}' not found`);
    }

    const currentSettings = (school.settings as Record<string, any>) || {};

    const updatedScale: GradingScaleConfig = {
      id: dto.id || currentSettings.gradingScale?.id || 'tenant-custom-scale',
      name: dto.name || currentSettings.gradingScale?.name || 'Custom School Grading Policy',
      passingThresholdPct: dto.passingThresholdPct,
      distinctionThresholdPct: dto.distinctionThresholdPct,
      continuousAssessmentWeightPct: dto.continuousAssessmentWeightPct,
      finalExamWeightPct: dto.finalExamWeightPct,
      bands: dto.bands && dto.bands.length > 0 ? dto.bands : DEFAULT_ETHIOPIAN_MOE_GRADING_SCALE.bands,
    };

    const updatedSettings = {
      ...currentSettings,
      gradingScale: updatedScale,
    };

    await this.prisma.school.update({
      where: { id: schoolId },
      data: { settings: updatedSettings as unknown as Prisma.InputJsonValue },
    });

    await this.auditService.log({
      schoolId,
      actorId: caller.userId,
      action: 'UPDATE_GRADING_SCALE',
      resource: 'GradingScaleConfig',
      metadata: {
        passingThresholdPct: updatedScale.passingThresholdPct,
        distinctionThresholdPct: updatedScale.distinctionThresholdPct,
        continuousAssessmentWeightPct: updatedScale.continuousAssessmentWeightPct,
        finalExamWeightPct: updatedScale.finalExamWeightPct,
      },
      ipAddress,
      userAgent,
    });

    return updatedScale;
  }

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
    if (!isSuperAdmin && caller.schoolId && subject.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Subject does not belong to caller school',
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
    if (!isSuperAdmin && caller.schoolId && term.academicYear.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Term does not belong to caller school',
      });
    }

    // 4. Calculate total weights for this term+subject+section to ensure <= 100%
    const existingAssessments = await this.prisma.assessment.findMany({
      where: {
        termId: dto.termId,
        subjectId: dto.subjectId,
        sectionId: dto.sectionId,
      },
    });

    const currentTotalWeight = existingAssessments.reduce(
      (sum, a) => sum + Number(a.weightPct),
      0,
    );

    if (currentTotalWeight + dto.weightPct > 100.0) {
      throw new BadRequestException({
        code: 'WEIGHT_EXCEEDED',
        message: `Cumulative assessment weight would exceed 100%. Currently configured: ${currentTotalWeight}%, attempting to add: ${dto.weightPct}%`,
      });
    }

    // 5. Create assessment
    const assessment = await this.prisma.assessment.create({
      data: {
        termId: dto.termId,
        subjectId: dto.subjectId,
        sectionId: dto.sectionId,
        title: dto.title,
        type: dto.type,
        maxScore: new Prisma.Decimal(dto.maxScore),
        weightPct: new Prisma.Decimal(dto.weightPct),
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
      },
      include: {
        term: true,
        subject: true,
        section: true,
      },
    });

    await this.auditService.log({
      schoolId: caller.schoolId || 'global',
      actorId: caller.userId,
      action: 'ASSESSMENT_CREATED',
      resource: 'Assessment',
      metadata: {
        id: assessment.id,
        title: assessment.title,
        type: assessment.type,
        weightPct: dto.weightPct,
      },
    });

    return assessment;
  }

  /**
   * Bulk Enter / Update marks for an assessment.
   */
  async enterMarks(assessmentId: string, dto: EnterMarksDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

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

    if (!isSuperAdmin && caller.schoolId && assessment.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Assessment does not belong to caller school context',
      });
    }

    if (assessment.isLocked) {
      throw new BadRequestException({
        code: 'ASSESSMENT_LOCKED',
        message: 'Assessment is officially locked and approved. Marks cannot be modified.',
      });
    }

    const maxScore = Number(assessment.maxScore);

    for (const item of dto.marks) {
      if (item.scoreObtained < 0 || item.scoreObtained > maxScore) {
        throw new BadRequestException({
          code: 'INVALID_SCORE_RANGE',
          message: `Score ${item.scoreObtained} is outside permissible range [0 - ${maxScore}] for student ${item.studentId}`,
        });
      }
    }

    const ops = dto.marks.map((m) =>
      this.prisma.studentMark.upsert({
        where: {
          assessmentId_studentId: {
            assessmentId,
            studentId: m.studentId,
          },
        },
        create: {
          assessmentId,
          studentId: m.studentId,
          scoreObtained: new Prisma.Decimal(m.scoreObtained),
          remarks: m.remarks,
          enteredByUserId: caller.userId,
        },
        update: {
          scoreObtained: new Prisma.Decimal(m.scoreObtained),
          remarks: m.remarks,
          enteredByUserId: caller.userId,
        },
      }),
    );

    const results = await this.prisma.$transaction(ops);

    await this.auditService.log({
      schoolId: caller.schoolId || 'global',
      actorId: caller.userId,
      action: 'ASSESSMENT_MARKS_RECORDED',
      resource: 'StudentMark',
      metadata: {
        assessmentId,
        count: results.length,
      },
    });

    return {
      message: `Successfully recorded marks for ${results.length} students`,
      recordsCount: results.length,
    };
  }

  /**
   * Lock or unlock assessment once marks entry is verified.
   */
  async setLockStatus(assessmentId: string, dto: LockAssessmentDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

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

    if (!isSuperAdmin && caller.schoolId && assessment.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Assessment does not belong to caller school context',
      });
    }

    const updated = await this.prisma.assessment.update({
      where: { id: assessmentId },
      data: { isLocked: dto.isLocked },
    });

    await this.auditService.log({
      schoolId: caller.schoolId || 'global',
      actorId: caller.userId,
      action: dto.isLocked ? 'ASSESSMENT_LOCKED' : 'ASSESSMENT_UNLOCKED',
      resource: 'Assessment',
      metadata: {
        id: assessmentId,
        isLocked: dto.isLocked,
      },
    });

    return updated;
  }

  /**
   * Get an assessment with all student marks.
   */
  async findById(id: string, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);

    const assessment = await this.prisma.assessment.findUnique({
      where: { id },
      include: {
        subject: true,
        section: {
          include: {
            gradeLevel: true,
            enrollments: {
              include: {
                student: {
                  include: {
                    user: {
                      select: {
                        username: true,
                        email: true,
                        phoneNumber: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
        term: {
          include: { academicYear: true },
        },
        studentMarks: {
          include: {
            student: {
              include: {
                user: {
                  select: {
                    username: true,
                    email: true,
                    phoneNumber: true,
                  },
                },
              },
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

    if (!isSuperAdmin && caller.schoolId && assessment.section.gradeLevel.schoolId !== caller.schoolId) {
      throw new ForbiddenException({
        code: 'CROSS_TENANT_ACCESS',
        message: 'Assessment does not belong to caller school context',
      });
    }

    return assessment;
  }

  /**
   * List assessments with optional filtering.
   */
  async findAll(query: QueryAssessmentsDto, caller: CallerContext) {
    const isSuperAdmin = caller.roles.includes(RoleType.SUPER_ADMIN);
    const { sectionId, subjectId, termId, type, page = 1, limit = 20 } = query;

    const where: Prisma.AssessmentWhereInput = {
      ...(sectionId ? { sectionId } : {}),
      ...(subjectId ? { subjectId } : {}),
      ...(termId ? { termId } : {}),
      ...(type ? { type } : {}),
      ...(!isSuperAdmin && caller.schoolId
        ? {
            section: {
              gradeLevel: {
                schoolId: caller.schoolId,
              },
            },
          }
        : {}),
    };

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    const [assessments, total] = await Promise.all([
      this.prisma.assessment.findMany({
        where,
        skip,
        take,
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
