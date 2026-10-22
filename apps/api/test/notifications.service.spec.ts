import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NotificationsService } from '../src/modules/notifications/notifications.service';
import {
  AnnouncementPriority,
  AnnouncementAudience,
  NotificationType,
} from '@edunexus/database';
import { RoleType } from '@edunexus/shared';

describe('NotificationsService', () => {
  let service: NotificationsService;
  let mockPrisma: any;
  let mockAudit: any;

  const mockSchoolId = 'school-menelik-001';
  const mockUserId = 'user-student-001';

  beforeEach(() => {
    mockPrisma = {
      announcement: {
        create: vi.fn(),
        findMany: vi.fn(),
        count: vi.fn(),
      },
      notification: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        count: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
      },
    };

    mockAudit = {
      log: vi.fn().mockResolvedValue(undefined),
    };

    service = new NotificationsService(mockPrisma, mockAudit);
  });

  describe('createAnnouncement', () => {
    it('should create an announcement and record an audit log', async () => {
      const dto = {
        title: 'National Examination Registration Deadline',
        content: 'All Grade 12 students must verify national IDs by Friday.',
        priority: AnnouncementPriority.HIGH,
        audience: AnnouncementAudience.STUDENTS,
      };

      const created = {
        id: 'ann-1',
        schoolId: mockSchoolId,
        ...dto,
      };

      mockPrisma.announcement.create.mockResolvedValue(created);

      const result = await service.createAnnouncement(
        mockSchoolId,
        dto,
        'user-admin-001',
      );

      expect(mockPrisma.announcement.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          schoolId: mockSchoolId,
          title: dto.title,
          priority: AnnouncementPriority.HIGH,
          audience: AnnouncementAudience.STUDENTS,
        }),
        include: expect.any(Object),
      });

      expect(mockAudit.log).toHaveBeenCalledWith(
        expect.objectContaining({
          action: 'COMMUNICATION.ANNOUNCEMENT_CREATED',
          resourceId: 'ann-1',
        }),
      );

      expect(result.id).toBe('ann-1');
    });
  });

  describe('getAnnouncements', () => {
    it('should filter announcements according to user role audience (e.g. STUDENT)', async () => {
      mockPrisma.announcement.findMany.mockResolvedValue([]);
      mockPrisma.announcement.count.mockResolvedValue(0);

      await service.getAnnouncements(
        mockSchoolId,
        [RoleType.STUDENT],
        { page: 1, limit: 10 },
      );

      expect(mockPrisma.announcement.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            schoolId: mockSchoolId,
            audience: {
              in: [AnnouncementAudience.ALL, AnnouncementAudience.STUDENTS],
            },
          }),
        }),
      );
    });

    it('should allow ADMIN to view announcements across all audiences', async () => {
      mockPrisma.announcement.findMany.mockResolvedValue([]);
      mockPrisma.announcement.count.mockResolvedValue(0);

      await service.getAnnouncements(
        mockSchoolId,
        [RoleType.SCHOOL_ADMIN],
        { page: 1, limit: 10 },
      );

      // Where clause should not restrict audience to a subset
      expect(mockPrisma.announcement.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            schoolId: mockSchoolId,
          }),
        }),
      );
    });
  });

  describe('notifications', () => {
    it('should send an in-app notification', async () => {
      const dto = {
        userId: mockUserId,
        title: 'New Grade Recorded',
        message: 'Mid-term exam mark for Physics has been published.',
        type: NotificationType.GRADE,
      };

      mockPrisma.notification.create.mockResolvedValue({
        id: 'notif-1',
        ...dto,
      });

      const result = await service.sendNotification(mockSchoolId, dto);

      expect(mockPrisma.notification.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          schoolId: mockSchoolId,
          userId: mockUserId,
          title: dto.title,
          type: NotificationType.GRADE,
        }),
      });

      expect(result.id).toBe('notif-1');
    });

    it('should mark all notifications as read for a user', async () => {
      mockPrisma.notification.updateMany.mockResolvedValue({ count: 5 });

      const result = await service.markAllAsRead(mockUserId);

      expect(mockPrisma.notification.updateMany).toHaveBeenCalledWith({
        where: { userId: mockUserId, isRead: false },
        data: expect.objectContaining({ isRead: true }),
      });

      expect(result.count).toBe(5);
    });
  });
});
