import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
  Patch,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { Request } from 'express';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { AcademicsService } from './academics.service';
import {
  CreateGradeLevelDto,
  CreateSectionDto,
  CreateSubjectDto,
  EnrollStudentDto,
  BatchPromoteDto,
  CreateAcademicYearDto,
  CreateTermDto,
  UpdateTermDto,
} from './dtos';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@ApiTags('Academics')
@ApiBearerAuth()
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('academics')
export class AcademicsController {
  constructor(private readonly academicsService: AcademicsService) {}

  /**
   * GET /api/v1/academics/grade-levels
   * List all grade levels for current school
   */
  @Get('grade-levels')
  @ApiOperation({ summary: 'List all grade levels (Grades 9-12 with stream branches)' })
  @ApiResponse({ status: 200, description: 'List of grade levels' })
  async getGradeLevels(@CurrentUser() user: AuthenticatedUser) {
    return this.academicsService.getGradeLevels({
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/academics/grade-levels
   * Create a grade level (Grades 9-12)
   */
  @Post('grade-levels')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create grade level in Ethiopian secondary curriculum' })
  @ApiResponse({ status: 201, description: 'Grade level successfully created' })
  async createGradeLevel(
    @Body() dto: CreateGradeLevelDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.createGradeLevel(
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

  /**
   * GET /api/v1/academics/sections
   * List physical classroom sections
   */
  @Get('sections')
  @ApiOperation({ summary: 'List classroom sections with campus, grade level, and enrollment counts' })
  @ApiResponse({ status: 200, description: 'List of sections' })
  async getSections(
    @CurrentUser() user: AuthenticatedUser,
    @Query('gradeLevelId') gradeLevelId?: string,
    @Query('campusId') campusId?: string,
  ) {
    return this.academicsService.getSections(
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      gradeLevelId,
      campusId,
    );
  }

  /**
   * POST /api/v1/academics/sections
   * Create a classroom section with capacity limit
   */
  @Post('sections')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create section attached to campus and grade level' })
  @ApiResponse({ status: 201, description: 'Section created' })
  async createSection(
    @Body() dto: CreateSectionDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.createSection(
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

  /**
   * GET /api/v1/academics/subjects
   * List subjects configured for school
   */
  @Get('subjects')
  @ApiOperation({ summary: 'List curriculum subjects by grade level' })
  @ApiResponse({ status: 200, description: 'List of subjects' })
  async getSubjects(
    @CurrentUser() user: AuthenticatedUser,
    @Query('gradeLevelId') gradeLevelId?: string,
  ) {
    return this.academicsService.getSubjects(
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      gradeLevelId,
    );
  }

  /**
   * POST /api/v1/academics/subjects
   * Create a curriculum subject
   */
  @Post('subjects')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create curriculum subject with weekly periods quota' })
  @ApiResponse({ status: 201, description: 'Subject created' })
  async createSubject(
    @Body() dto: CreateSubjectDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.createSubject(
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

  /**
   * POST /api/v1/academics/enrollments
   * Enroll student into a section for an academic year
   */
  @Post('enrollments')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Enroll student into a section for academic year (enforces capacity & unique enrollment)',
  })
  @ApiResponse({ status: 201, description: 'Student successfully enrolled' })
  async enrollStudent(
    @Body() dto: EnrollStudentDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.enrollStudent(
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

  /**
   * POST /api/v1/academics/enrollments/promote
   * Batch promote students to target section and academic year
   */
  @Post('enrollments/promote')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Batch promote students to next grade section and academic year' })
  @ApiResponse({ status: 200, description: 'Batch promotion completed' })
  async batchPromote(
    @Body() dto: BatchPromoteDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.batchPromote(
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

  /**
   * GET /api/v1/academics/academic-years
   * List all academic years configured for tenant
   */
  @Get('academic-years')
  @ApiOperation({ summary: 'List all academic years with term structures' })
  @ApiResponse({ status: 200, description: 'List of academic years' })
  async getAcademicYears(@CurrentUser() user: AuthenticatedUser) {
    return this.academicsService.getAcademicYears({
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * GET /api/v1/academics/academic-years/current
   * Get the active current academic year and terms
   */
  @Get('academic-years/current')
  @ApiOperation({ summary: 'Get currently active academic year and terms' })
  @ApiResponse({ status: 200, description: 'Active academic year' })
  async getCurrentAcademicYear(@CurrentUser() user: AuthenticatedUser) {
    return this.academicsService.getCurrentAcademicYear({
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/academics/academic-years
   * Create an academic year with canonical dates
   */
  @Post('academic-years')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create configurable academic year' })
  @ApiResponse({ status: 201, description: 'Academic year created' })
  async createAcademicYear(
    @Body() dto: CreateAcademicYearDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.createAcademicYear(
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

  /**
   * PATCH /api/v1/academics/academic-years/:id/current
   * Switch the current active academic year
   */
  @Patch('academic-years/:id/current')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL)
  @ApiOperation({ summary: 'Set academic year as current active school year' })
  async setCurrentAcademicYear(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.setCurrentAcademicYear(
      id,
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      ip,
      userAgent,
    );
  }

  /**
   * GET /api/v1/academics/terms
   * List terms for academic year or school
   */
  @Get('terms')
  @ApiOperation({ summary: 'List academic terms with start/end dates' })
  @ApiResponse({ status: 200, description: 'List of terms' })
  async getTerms(
    @CurrentUser() user: AuthenticatedUser,
    @Query('academicYearId') academicYearId?: string,
  ) {
    return this.academicsService.getTerms(
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      academicYearId,
    );
  }

  /**
   * POST /api/v1/academics/terms
   * Create a term
   */
  @Post('terms')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create term in an academic year' })
  async createTerm(
    @Body() dto: CreateTermDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.createTerm(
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

  /**
   * PATCH /api/v1/academics/terms/:id
   * Update term dates or status
   */
  @Patch('terms/:id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @ApiOperation({ summary: 'Update term dates or operational status' })
  async updateTerm(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTermDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.academicsService.updateTerm(
      id,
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
}
