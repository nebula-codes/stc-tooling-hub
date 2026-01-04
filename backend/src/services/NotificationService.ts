import { PrismaClient } from '@prisma/client';
import { logger } from '../config/logger.js';

const prisma = new PrismaClient();

export interface UexNotification {
  id: number;
  message: string;
  redir: string;
  code: string | null;
  date_added: number;
  date_read: number;
}

export interface NotificationHistoryItem {
  id: string;
  uexId: number;
  sender: string;
  message: string;
  redirectUrl: string | null;
  dateAdded: Date;
  dateRead: Date | null;
  createdAt: Date;
}

export interface PaginatedNotifications {
  items: NotificationHistoryItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

class NotificationService {
  /**
   * Store notifications from UEX API response.
   * Only stores new notifications (by uexId).
   * Returns the count of newly stored notifications.
   */
  async storeNotifications(notifications: UexNotification[]): Promise<number> {
    let storedCount = 0;

    for (const notif of notifications) {
      // Parse sender from message (format: "Username: message")
      const colonIndex = notif.message.indexOf(':');
      let sender = 'UEX';
      let messageText = notif.message;

      if (colonIndex > 0 && colonIndex < 30) {
        sender = notif.message.substring(0, colonIndex).trim();
        messageText = notif.message.substring(colonIndex + 1).trim();
      }

      try {
        await prisma.notificationHistory.upsert({
          where: { uexId: notif.id },
          update: {
            // Update read status if it changed
            dateRead: notif.date_read > 0 ? new Date(notif.date_read * 1000) : null,
          },
          create: {
            uexId: notif.id,
            sender,
            message: messageText,
            redirectUrl: notif.redir || null,
            dateAdded: new Date(notif.date_added * 1000),
            dateRead: notif.date_read > 0 ? new Date(notif.date_read * 1000) : null,
          },
        });
        storedCount++;
      } catch (error) {
        // Likely a unique constraint violation, which is fine
        logger.debug('Notification already exists', { uexId: notif.id });
      }
    }

    if (storedCount > 0) {
      logger.info('Stored notifications', { count: storedCount });
    }

    return storedCount;
  }

  /**
   * Get paginated notification history with optional search
   */
  async getHistory(page: number = 1, pageSize: number = 20, search?: string): Promise<PaginatedNotifications> {
    const skip = (page - 1) * pageSize;

    const where = search
      ? {
          OR: [
            { sender: { contains: search } },
            { message: { contains: search } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      prisma.notificationHistory.findMany({
        where,
        orderBy: { dateAdded: 'desc' },
        skip,
        take: pageSize,
      }),
      prisma.notificationHistory.count({ where }),
    ]);

    return {
      items: items.map(item => ({
        id: item.id,
        uexId: item.uexId,
        sender: item.sender,
        message: item.message,
        redirectUrl: item.redirectUrl,
        dateAdded: item.dateAdded,
        dateRead: item.dateRead,
        createdAt: item.createdAt,
      })),
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  /**
   * Get unread notification count
   */
  async getUnreadCount(): Promise<number> {
    return prisma.notificationHistory.count({
      where: { dateRead: null },
    });
  }

  /**
   * Clear all notification history
   */
  async clearHistory(): Promise<void> {
    await prisma.notificationHistory.deleteMany();
    logger.info('Notification history cleared');
  }

  /**
   * Get notification statistics
   */
  async getStatistics(): Promise<{
    total: number;
    unread: number;
    read: number;
    topSenders: Array<{ sender: string; count: number }>;
    last24Hours: number;
    last7Days: number;
    last30Days: number;
    byDay: Array<{ date: string; count: number }>;
  }> {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [total, unread, last24Hours, last7Days, last30Days, allNotifications] = await Promise.all([
      prisma.notificationHistory.count(),
      prisma.notificationHistory.count({ where: { dateRead: null } }),
      prisma.notificationHistory.count({ where: { dateAdded: { gte: oneDayAgo } } }),
      prisma.notificationHistory.count({ where: { dateAdded: { gte: sevenDaysAgo } } }),
      prisma.notificationHistory.count({ where: { dateAdded: { gte: thirtyDaysAgo } } }),
      prisma.notificationHistory.findMany({
        where: { dateAdded: { gte: thirtyDaysAgo } },
        select: { sender: true, dateAdded: true },
      }),
    ]);

    // Calculate top senders
    const senderCounts = new Map<string, number>();
    for (const notif of allNotifications) {
      senderCounts.set(notif.sender, (senderCounts.get(notif.sender) || 0) + 1);
    }
    const topSenders = Array.from(senderCounts.entries())
      .map(([sender, count]) => ({ sender, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Calculate by day (last 7 days)
    const byDayMap = new Map<string, number>();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      byDayMap.set(dateStr, 0);
    }
    for (const notif of allNotifications) {
      const dateStr = notif.dateAdded.toISOString().split('T')[0];
      if (byDayMap.has(dateStr)) {
        byDayMap.set(dateStr, (byDayMap.get(dateStr) || 0) + 1);
      }
    }
    const byDay = Array.from(byDayMap.entries()).map(([date, count]) => ({ date, count }));

    return {
      total,
      unread,
      read: total - unread,
      topSenders,
      last24Hours,
      last7Days,
      last30Days,
      byDay,
    };
  }
}

export const notificationService = new NotificationService();
