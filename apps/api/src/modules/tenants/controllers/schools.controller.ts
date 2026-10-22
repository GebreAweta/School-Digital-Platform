import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Query,
  Req,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { SchoolsService } from '../services/schools.service';
import {
  CreateSchoolDto,
  UpdateSchoolDto,
  CreateCampusDto,
  CreateAcademicYearDto,
  QuerySchoolsDto,
} from '../dtos';
import { Roles } from '../../../common/decorators/roles.decorator';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { CurrentTenant } from '../../../common/decorators/tenant.decorator';
import { TenantAuthGuard } from '../../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../../common/guards/roles.guard';
import { AuthenticatedUser } from '../../../common/interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@ApiTags('Schools')
@ApiBearerAuth()
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('schools')
export class SchoolsController {
  constructor(private readonly schoolsService: SchoolsService) {}

  /**
   * GET /api/v1/schools
   * List all schools with pagination (SUPER_ADMIN only)
   */
  @Get()
  @Roles(RoleType.SUPER_ADMIN)
  @ApiOperation({ summary: 'List all registered schools with pagination (SUPER_ADMIN only)' })
  @ApiResponse({ status: 200, description: 'Paginated list of schools' })
  async findAll(@Query() query: QuerySchoolsDto) {
    return this.schoolsService.findAll(query);
  }

  /**
   * POST /api/v1/schools
   * Provision new school tenant (SUPER_ADMIN only)
   */
  @Post()
  @Roles(RoleType.SUPER_ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Provision a new school tenant (SUPER_ADMIN only)' })
  @ApiResponse({ status: 201, description: 'School successfully provisioned' })
  async create(
    @Body() dto: CreateSchoolDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.schoolsService.create(dto, user?.userId, ip, userAgent);
  }

  /**
   * GET /api/v1/schools/current
   * Retrieve current school profile and settings for authenticated caller
   */
  @Get('current')
  @ApiOperation({ summary: 'Retrieve current school profile, campuses, and settings' })
  @ApiResponse({ status: 200, description: 'Current school profile details' })
  async getCurrentSchool(@CurrentTenant('schoolId') schoolId: string) {
    return this.schoolsService.getCurrentSchool(schoolId);
  }

  /**
   * PATCH /api/v1/schools/current
   * Update school settings/branding (SCHOOL_ADMIN only)
   */
  @Patch('current')
  @Roles(RoleType.SCHOOL_ADMIN)
  @ApiOperation({ summary: 'Update current school settings, contact, or branding (SCHOOL_ADMIN only)' })
  @ApiResponse({ status: 200, description: 'School successfully updated' })
  async updateCurrentSchool(
    @CurrentTenant('schoolId') schoolId: string,
    @Body() dto: UpdateSchoolDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.schoolsService.updateCurrentSchool(
      schoolId,
      dto,
      user?.userId,
      ip,
      userAgent,
    );
  }

  /**
   * GET /api/v1/schools/campuses
   * List campuses for current school
   */
  @Get('campuses')
  @ApiOperation({ summary: 'List all campuses for current school tenant' })
  @ApiResponse({ status: 200, description: 'List of campuses' })
  async getCampuses(@CurrentTenant('schoolId') schoolId: string) {
    return this.schoolsService.getCampuses(schoolId);
  }

  /**
   * POST /api/v1/schools/campuses
   * Add campus (SCHOOL_ADMIN, PRINCIPAL)
   */
  @Post('campuses')
  @Roles(RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Add a new campus to current school (SCHOOL_ADMIN, PRINCIPAL)' })
  @ApiResponse({ status: 201, description: 'Campus successfully created' })
  async createCampus(
    @CurrentTenant('schoolId') schoolId: string,
    @Body() dto: CreateCampusDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.schoolsService.createCampus(
      schoolId,
      dto,
      user?.userId,
      ip,
      userAgent,
    );
  }

  /**
   * GET /api/v1/schools/academic-years
   * List academic years for current school
   */
  @Get('academic-years')
  @ApiOperation({ summary: 'List all academic years and term schedules for current school tenant' })
  @ApiResponse({ status: 200, description: 'List of academic years' })
  async getAcademicYears(@CurrentTenant('schoolId') schoolId: string) {
    return this.schoolsService.getAcademicYears(schoolId);
  }

  /**
   * POST /api/v1/schools/academic-years
   * Create academic year with terms (Semester 1 & 2) (SCHOOL_ADMIN only)
   */
  @Post('academic-years')
  @Roles(RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create Ethiopian academic year with terms (Semester 1 & 2) (SCHOOL_ADMIN only)',
  })
  @ApiResponse({ status: 201, description: 'Academic year and terms successfully created' })
  async createAcademicYear(
    @CurrentTenant('schoolId') schoolId: string,
    @Body() dto: CreateAcademicYearDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.schoolsService.createAcademicYear(
      schoolId,
      dto,
      user?.userId,
      ip,
      userAgent,
    );
  }

  /**
   * GET /api/v1/schools/academic-years/current
   * Get active academic year & terms
   */
  @Get('academic-years/current')
  @ApiOperation({ summary: 'Get current active academic year and terms' })
  @ApiResponse({ status: 200, description: 'Current active academic year' })
  async getCurrentAcademicYear(@CurrentTenant('schoolId') schoolId: string) {
    return this.schoolsService.getCurrentAcademicYear(schoolId);
  }
}
