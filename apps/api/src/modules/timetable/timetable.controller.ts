import {
  Controller,
  Get,
  Post,
  Delete,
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
import { TimetableService } from './timetable.service';
import {
  CreateTimetableEntryDto,
  CreatePeriodSlotDto,
  CreateRoomDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Timetable')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('timetable')
export class TimetableController {
  constructor(private readonly timetableService: TimetableService) {}

  @Post('period-slots')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @ApiOperation({ summary: 'Configure a period time slot' })
  @ApiResponse({ status: 201, description: 'Period slot registered' })
  async createPeriodSlot(
    @Body() dto: CreatePeriodSlotDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.createPeriodSlot(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('period-slots')
  @ApiOperation({ summary: 'List configured period slots for school' })
  async getPeriodSlots(@CurrentUser() user: AuthenticatedUser) {
    return this.timetableService.getPeriodSlots({
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Post('rooms')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.PRINCIPAL)
  @ApiOperation({ summary: 'Register a classroom or laboratory' })
  @ApiResponse({ status: 201, description: 'Room registered' })
  async createRoom(
    @Body() dto: CreateRoomDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.createRoom(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('rooms')
  @ApiOperation({ summary: 'List physical rooms and laboratories' })
  async getRooms(
    @Query('campusId') campusId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.getRooms(
      {
        userId: user.userId,
        schoolId: user.schoolId,
        roles: user.roles,
      },
      campusId,
    );
  }

  @Post('entries')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @ApiOperation({ summary: 'Schedule a period slot with conflict collision prevention' })
  @ApiResponse({ status: 201, description: 'Timetable entry scheduled' })
  async createEntry(
    @Body() dto: CreateTimetableEntryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.createEntry(dto, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('sections/:id')
  @ApiOperation({ summary: 'Get weekly timetable schedule for a classroom section' })
  async getSectionTimetable(
    @Param('id', ParseUUIDPipe) sectionId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.getSectionTimetable(sectionId, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Get('teachers/:id')
  @ApiOperation({ summary: 'Get weekly timetable schedule for a faculty member' })
  async getTeacherTimetable(
    @Param('id', ParseUUIDPipe) teacherId: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.getTeacherTimetable(teacherId, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }

  @Delete('entries/:id')
  @Roles(RoleType.SUPER_ADMIN, RoleType.SCHOOL_ADMIN, RoleType.ACADEMIC_COORDINATOR)
  @ApiOperation({ summary: 'Remove a scheduled timetable entry' })
  async deleteEntry(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.timetableService.deleteEntry(id, {
      userId: user.userId,
      schoolId: user.schoolId,
      roles: user.roles,
    });
  }
}
