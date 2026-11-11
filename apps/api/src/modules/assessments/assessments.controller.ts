import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AssessmentsService } from './assessments.service';
import {
  CreateAssessmentDto,
  EnterMarksDto,
  LockAssessmentDto,
  QueryAssessmentsDto,
  UpdateGradingScaleDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Assessments & Homework')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('assessments')
export class AssessmentsController {
  constructor(private readonly assessmentsService: AssessmentsService) {}

  @Get('grading-scale')
  @ApiOperation({ summary: 'Get configurable grading scale and assessment weight distribution' })
  @ApiResponse({ status: 200, description: 'Active school grading scale policy' })
  async getGradingScale(@CurrentUser() user: AuthenticatedUser) {
    return this.assessmentsService.getGradingScale({
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Put('grading-scale')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL, RoleType.ACADEMIC_COORDINATOR)
  @ApiOperation({ summary: 'Update configurable grading policy (weights, passing threshold, letter grade bands)' })
  @ApiResponse({ status: 200, description: 'Grading scale policy updated' })
  async updateGradingScale(
    @Body() dto: UpdateGradingScaleDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.assessmentsService.updateGradingScale(
      dto,
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      ip,
      userAgent,
    );
  }

  @Post()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.TEACHER, RoleType.ACADEMIC_COORDINATOR)
  @ApiOperation({ summary: 'Create an assessment (Quiz, Homework, Mid-Exam, Project, Final Exam)' })
  @ApiResponse({ status: 201, description: 'Assessment created' })
  async create(
    @Body() dto: CreateAssessmentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.assessmentsService.create(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get()
  @ApiOperation({ summary: 'List assessments with filters by section, subject, term, or type' })
  async findAll(
    @Query() query: QueryAssessmentsDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.assessmentsService.findAll(query, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get assessment details with student marks roster' })
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.assessmentsService.findById(id, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Post(':id/marks')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.TEACHER)
  @ApiOperation({ summary: 'Bulk enter or update student marks for an assessment' })
  @ApiResponse({ status: 200, description: 'Marks successfully recorded' })
  async enterMarks(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: EnterMarksDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.assessmentsService.enterMarks(id, dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Patch(':id/lock')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR, RoleType.PRINCIPAL)
  @ApiOperation({ summary: 'Lock or unlock an assessment to prevent marks tampering' })
  async setLockStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: LockAssessmentDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.assessmentsService.setLockStatus(id, dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }
}
