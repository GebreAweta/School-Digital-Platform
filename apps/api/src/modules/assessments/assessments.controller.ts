import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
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
