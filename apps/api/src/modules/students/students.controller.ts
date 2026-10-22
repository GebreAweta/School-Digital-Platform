import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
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
import { StudentsService } from './students.service';
import { CreateStudentDto, UpdateStudentDto, QueryStudentsDto } from './dtos';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { OwnershipGuard } from '../../common/guards/ownership.guard';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@ApiTags('Students')
@ApiBearerAuth()
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  /**
   * GET /api/v1/students
   * Paginated search by name (English or Amharic), admissionNumber, gradeLevelId, sectionId
   */
  @Get()
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.ACADEMIC_COORDINATOR,
    RoleType.TEACHER,
    RoleType.COUNSELOR,
  )
  @ApiOperation({ summary: 'Paginated search of students with section and grade-level filters' })
  @ApiResponse({ status: 200, description: 'Paginated student list' })
  async findAll(
    @Query() query: QueryStudentsDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.studentsService.findAll(query, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/students
   * Admit student (creates User account + StudentProfile + optional initial Enrollment in section)
   */
  @Post()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Admit student, create credentials, and optionally enroll in section' })
  @ApiResponse({ status: 201, description: 'Student successfully admitted' })
  async create(
    @Body() dto: CreateStudentDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.studentsService.create(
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
   * GET /api/v1/students/:id
   * Retrieve student profile with parent relations and enrollments.
   * Enforces OwnershipGuard and confidential PII masking for medicalConditions.
   */
  @Get(':id')
  @UseGuards(OwnershipGuard)
  @ApiOperation({
    summary: 'Retrieve detailed student profile (PII masked for non-counselor/non-parent roles)',
  })
  @ApiResponse({ status: 200, description: 'Student profile details' })
  async findById(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.studentsService.findById(id, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * PATCH /api/v1/students/:id
   * Update student demographic information
   */
  @Patch(':id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL)
  @ApiOperation({ summary: 'Update demographic or contact info for student' })
  @ApiResponse({ status: 200, description: 'Student profile updated' })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateStudentDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.studentsService.update(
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
