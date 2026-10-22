import {
  Controller,
  Get,
  Post,
  Delete,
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
import { TeachersService } from './teachers.service';
import { CreateTeacherDto, AssignSubjectDto, QueryTeachersDto } from './dtos';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';
import { RoleType } from '@edunexus/shared';

@ApiTags('Teachers')
@ApiBearerAuth()
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  /**
   * GET /api/v1/teachers
   * List teachers with assigned subjects and homeroom sections
   */
  @Get()
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.ACADEMIC_COORDINATOR,
    RoleType.HR_MANAGER,
  )
  @ApiOperation({ summary: 'List teachers with subject assignments and homeroom allocations' })
  @ApiResponse({ status: 200, description: 'Paginated list of teachers' })
  async findAll(
    @Query() query: QueryTeachersDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.teachersService.findAll(query, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  /**
   * POST /api/v1/teachers
   * Create teacher user account and TeacherProfile
   */
  @Post()
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.HR_MANAGER)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create teacher user credentials and profile' })
  @ApiResponse({ status: 201, description: 'Teacher profile successfully created' })
  async create(
    @Body() dto: CreateTeacherDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.teachersService.create(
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
   * POST /api/v1/teachers/:id/assign-subject
   * Assign teacher to a Subject
   */
  @Post(':id/assign-subject')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Assign a curriculum subject to a teacher' })
  @ApiResponse({ status: 200, description: 'Subject assigned to teacher' })
  async assignSubject(
    @Param('id') teacherId: string,
    @Body() dto: AssignSubjectDto,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.teachersService.assignSubject(
      teacherId,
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
   * DELETE /api/v1/teachers/:id/assign-subject/:subjectId
   * Unassign subject from teacher
   */
  @Delete(':id/assign-subject/:subjectId')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unassign curriculum subject from teacher' })
  @ApiResponse({ status: 200, description: 'Subject unassigned' })
  async unassignSubject(
    @Param('id') teacherId: string,
    @Param('subjectId') subjectId: string,
    @CurrentUser() user: AuthenticatedUser,
    @Req() req: Request,
  ) {
    const ip = req.ip || (req.headers['x-forwarded-for'] as string);
    const userAgent = req.headers['user-agent'];
    return this.teachersService.unassignSubject(
      teacherId,
      subjectId,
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
