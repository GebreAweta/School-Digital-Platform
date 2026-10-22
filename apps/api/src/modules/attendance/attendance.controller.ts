import {
  Controller,
  Get,
  Post,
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
import { AttendanceService } from './attendance.service';
import {
  CreateAttendanceSessionDto,
  BulkAttendanceRecordsDto,
  QueryAttendanceDto,
  RecordTeacherAttendanceDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Attendance')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('sessions')
  @Roles(
    RoleType.TEACHER,
    RoleType.CLASS_TEACHER,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
  )
  @ApiOperation({ summary: 'Create or retrieve attendance roll-call session for a section' })
  @ApiResponse({ status: 201, description: 'Attendance session ready for recording' })
  async createOrGetSession(
    @Body() dto: CreateAttendanceSessionDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.attendanceService.createOrGetSession(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Post('sessions/:id/records')
  @Roles(RoleType.TEACHER, RoleType.CLASS_TEACHER, RoleType.SCHOOL_ADMIN)
  @ApiOperation({ summary: 'Bulk submit student roll-call records for an attendance session' })
  @ApiResponse({ status: 200, description: 'Attendance records successfully persisted' })
  async submitRecords(
    @Param('id', ParseUUIDPipe) sessionId: string,
    @Body() dto: BulkAttendanceRecordsDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.attendanceService.submitRecords(sessionId, dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('students/:id/summary')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.ACADEMIC_COORDINATOR,
    RoleType.TEACHER,
    RoleType.CLASS_TEACHER,
    RoleType.COUNSELOR,
    RoleType.PARENT,
    RoleType.STUDENT,
  )
  @ApiOperation({ summary: 'Get monthly attendance statistics and breakdown for a student' })
  @ApiResponse({ status: 200, description: 'Student monthly attendance summary' })
  async getStudentSummary(
    @Param('id', ParseUUIDPipe) studentId: string,
    @Query('month') month?: string,
    @Query('year') year?: string,
    @CurrentUser() user?: AuthenticatedUser,
  ) {
    return this.attendanceService.getStudentSummary(
      studentId,
      month ? parseInt(month, 10) : undefined,
      year ? parseInt(year, 10) : undefined,
      user
        ? {
            userId: user.userId,
            schoolId: user.schoolId,
            roles: user.roles,
          }
        : undefined,
    );
  }

  @Get('analytics')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.ACADEMIC_COORDINATOR,
  )
  @ApiOperation({ summary: 'Get school-wide daily attendance analytics and section breakdown' })
  @ApiResponse({ status: 200, description: 'School daily attendance metrics' })
  async getSchoolAnalytics(
    @Query('date') date: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.attendanceService.getSchoolAnalytics(
      date || new Date().toISOString().split('T')[0],
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
    );
  }

  @Post('teachers')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.HR_MANAGER,
  )
  @ApiOperation({ summary: 'Record daily attendance check-in or status for a faculty member' })
  @ApiResponse({ status: 201, description: 'Teacher attendance logged' })
  async recordTeacherAttendance(
    @Body() dto: RecordTeacherAttendanceDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.attendanceService.recordTeacherAttendance(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }
}
