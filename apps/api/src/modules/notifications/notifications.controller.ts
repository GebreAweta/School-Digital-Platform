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
import { NotificationsService } from './notifications.service';
import {
  CreateAnnouncementDto,
  QueryAnnouncementsDto,
  SendNotificationDto,
  NotificationQueryDto,
} from './dtos';
import { TenantAuthGuard } from '../../common/guards/tenant-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoleType } from '@edunexus/shared';
import { AuthenticatedUser } from '../../common/interfaces/authenticated-user.interface';

@ApiTags('Announcements & Notifications')
@ApiBearerAuth('JWT-auth')
@UseGuards(TenantAuthGuard, RolesGuard)
@Controller('communication')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('announcements')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.ACADEMIC_COORDINATOR,
  )
  @ApiOperation({ summary: 'Publish a school-wide or targeted announcement' })
  @ApiResponse({ status: 201, description: 'Announcement published' })
  async createAnnouncement(
    @Body() dto: CreateAnnouncementDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.notificationsService.createAnnouncement(
      user.schoolId!,
      dto,
      user.userId,
    );
  }

  @Get('announcements')
  @ApiOperation({ summary: 'Get announcements targeted to user role' })
  @ApiResponse({ status: 200, description: 'List of announcements' })
  async getAnnouncements(
    @Query() query: QueryAnnouncementsDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.notificationsService.getAnnouncements(
      user.schoolId!,
      user.roles,
      query,
    );
  }

  @Get('notifications')
  @ApiOperation({ summary: 'Get notifications for current authenticated user' })
  @ApiResponse({ status: 200, description: 'User notifications' })
  async getUserNotifications(
    @Query() query: NotificationQueryDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.notificationsService.getUserNotifications(user.userId, query);
  }

  @Patch('notifications/:id/read')
  @ApiOperation({ summary: 'Mark a notification as read' })
  @ApiResponse({ status: 200, description: 'Notification updated' })
  async markAsRead(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.notificationsService.markAsRead(user.userId, id);
  }

  @Patch('notifications/read-all')
  @ApiOperation({ summary: 'Mark all notifications as read for current user' })
  @ApiResponse({ status: 200, description: 'All notifications marked as read' })
  async markAllAsRead(@CurrentUser() user: AuthenticatedUser) {
    return this.notificationsService.markAllAsRead(user.userId);
  }

  @Post('notifications/send')
  @Roles(
    RoleType.SUPER_ADMIN,
    RoleType.SCHOOL_ADMIN,
    RoleType.PRINCIPAL,
    RoleType.VICE_PRINCIPAL,
    RoleType.CLASS_TEACHER,
  )
  @ApiOperation({ summary: 'Dispatch an in-app notification to a specific user' })
  @ApiResponse({ status: 201, description: 'Notification dispatched' })
  async sendNotification(
    @Body() dto: SendNotificationDto,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.notificationsService.sendNotification(user.schoolId!, dto);
  }
}
