import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import {
  CreateAnnouncementDto,
  QueryAnnouncementsDto,
  SendNotificationDto,
  NotificationQueryDto,
} from './dtos/notifications.dto';
import {
  AnnouncementAudience,
  AnnouncementPriority,
  NotificationType,
  Prisma,
} from '@edunexus/database';
import { RoleType } from '@edunexus/shared';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async createAnnouncement(
    schoolId: string,
    dto: CreateAnnouncementDto,
    authorId: string,
  ) {
    const announcement = await this.prisma.announcement.create({
      data: {
        schoolId,
        title: dto.title,
        content: dto.content,
        priority: dto.priority ?? AnnouncementPriority.NORMAL,
        audience: dto.audience ?? AnnouncementAudience.ALL,
        authorId,
        expiresAt: dto.expiresAt ? new Date(dto.expiresAt) : null,
      },
      include: {
        author: {
          select: {
            id: true,
            username: true,
          },
        },
      },
    });

    await this.auditService.log({
      schoolId,
      actorId: authorId,
      action: 'COMMUNICATION.ANNOUNCEMENT_CREATED',
      resource: 'Announcement',
      resourceId: announcement.id,
      metadata: {
        title: announcement.title,
        priority: announcement.priority,
        audience: announcement.audience,
      },
    });

    return announcement;
  }

  async getAnnouncements(
    schoolId: string,
    userRoles: string[],
    query: QueryAnnouncementsDto,
  ) {
    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 20;
    const skip = (page - 1) * limit;

    const where: Prisma.AnnouncementWhereInput = {
      schoolId,
    };

    if (query.priority) {
      where.priority = query.priority;
    }

    const isAdmin = userRoles.some((r) =>
      [
        RoleType.SUPER_ADMIN,
        RoleType.SCHOOL_ADMIN,
        RoleType.PRINCIPAL,
        RoleType.VICE_PRINCIPAL,
      ].includes(r as RoleType),
    );

    if (!isAdmin) {
      const allowedAudiences: AnnouncementAudience[] = [AnnouncementAudience.ALL];

      if (userRoles.includes(RoleType.TEACHER) || userRoles.includes(RoleType.CLASS_TEACHER)) {
        allowedAudiences.push(AnnouncementAudience.TEACHERS);
      }
      if (userRoles.includes(RoleType.STUDENT)) {
        allowedAudiences.push(AnnouncementAudience.STUDENTS);
      }
      if (userRoles.includes(RoleType.PARENT)) {
        allowedAudiences.push(AnnouncementAudience.PARENTS);
      }
      if (
        userRoles.includes(RoleType.HR_MANAGER) ||
        userRoles.includes(RoleType.ACCOUNTANT) ||
        userRoles.includes(RoleType.LIBRARIAN) ||
        userRoles.includes(RoleType.TRANSPORT_MANAGER)
      ) {
        allowedAudiences.push(AnnouncementAudience.STAFF);
      }

      where.audience = { in: allowedAudiences };
    } else if (query.audience) {
      where.audience = query.audience;
    }

    const [items, total] = await Promise.all([
      this.prisma.announcement.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ priority: 'desc' }, { publishedAt: 'desc' }],
        include: {
          author: {
            select: {
              id: true,
              username: true,
            },
          },
        },
      }),
      this.prisma.announcement.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async sendNotification(schoolId: string, dto: SendNotificationDto) {
    return this.prisma.notification.create({
      data: {
        schoolId,
        userId: dto.userId,
        title: dto.title,
        message: dto.message,
        type: dto.type ?? NotificationType.SYSTEM,
        metadata: dto.metadata ? (dto.metadata as Prisma.InputJsonValue) : Prisma.JsonNull,
      },
    });
  }

  async getUserNotifications(userId: string, query: NotificationQueryDto) {
    const page = query.page && query.page > 0 ? query.page : 1;
    const limit = query.limit && query.limit > 0 ? query.limit : 20;
    const skip = (page - 1) * limit;

    const where: Prisma.NotificationWhereInput = {
      userId,
    };

    if (query.unreadOnly) {
      where.isRead = false;
    }

    const [items, total, unreadCount] = await Promise.all([
      this.prisma.notification.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.notification.count({ where }),
      this.prisma.notification.count({ where: { userId, isRead: false } }),
    ]);

    return {
      items,
      total,
      unreadCount,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async markAsRead(userId: string, notificationId: string) {
    const notification = await this.prisma.notification.findFirst({
      where: { id: notificationId, userId },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found.');
    }

    return this.prisma.notification.update({
      where: { id: notificationId },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
  }

  async markAllAsRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
  }
}
