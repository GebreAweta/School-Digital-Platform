import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AiService } from './ai.service';
import {
  AskStudentTutorDto,
  GenerateLessonPlanDto,
  SummarizeStudentProgressDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('AI Educational Assistant')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('tutor')
  @Roles(
    RoleType.STUDENT,
    RoleType.TEACHER,
    RoleType.CLASS_TEACHER,
    RoleType.PRINCIPAL,
    RoleType.SCHOOL_ADMIN,
    RoleType.SUPER_ADMIN,
  )
  @ApiOperation({
    summary: 'Socratic student tutoring aligned with Ethiopian national secondary curriculum',
  })
  @ApiResponse({ status: 200, description: 'Pedagogical curriculum-aligned response' })
  async askTutor(@Body() dto: AskStudentTutorDto) {
    return this.aiService.askStudentTutor(dto);
  }

  @Post('lesson-plan')
  @Roles(
    RoleType.TEACHER,
    RoleType.CLASS_TEACHER,
    RoleType.ACADEMIC_COORDINATOR,
    RoleType.PRINCIPAL,
    RoleType.SCHOOL_ADMIN,
    RoleType.SUPER_ADMIN,
  )
  @ApiOperation({
    summary: 'Generate structured MoE lesson plans for Ethiopian secondary teachers',
  })
  @ApiResponse({ status: 200, description: 'Structured lesson plan generated' })
  async generateLessonPlan(@Body() dto: GenerateLessonPlanDto) {
    return this.aiService.generateLessonPlan(dto);
  }

  @Post('student-summary')
  @Roles(
    RoleType.PARENT,
    RoleType.TEACHER,
    RoleType.CLASS_TEACHER,
    RoleType.COUNSELOR,
    RoleType.PRINCIPAL,
    RoleType.SCHOOL_ADMIN,
    RoleType.SUPER_ADMIN,
  )
  @ApiOperation({
    summary: 'Synthesize student attendance and grades into an actionable parent progress report',
  })
  @ApiResponse({ status: 200, description: 'Student progress narrative generated' })
  async summarizeStudentProgress(
    @Body() dto: SummarizeStudentProgressDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.aiService.summarizeStudentProgress(user.schoolId!, dto);
  }
}
