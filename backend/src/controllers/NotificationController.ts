import { Request, Response } from 'express';
import { notificationService } from '../services/NotificationService.js';
import { asyncHandler } from '../utils/index.js';

export class NotificationController {
  getHistory = asyncHandler(async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const pageSize = Math.min(parseInt(req.query.pageSize as string) || 20, 100);
    const search = req.query.search as string | undefined;

    const result = await notificationService.getHistory(page, pageSize, search);

    res.json({
      success: true,
      data: result.items,
      meta: {
        total: result.total,
        page: result.page,
        pageSize: result.pageSize,
        totalPages: result.totalPages,
      },
    });
  });

  getStatistics = asyncHandler(async (_req: Request, res: Response) => {
    const stats = await notificationService.getStatistics();

    res.json({
      success: true,
      data: stats,
    });
  });

  getUnreadCount = asyncHandler(async (_req: Request, res: Response) => {
    const count = await notificationService.getUnreadCount();

    res.json({
      success: true,
      data: { unreadCount: count },
    });
  });

  clearHistory = asyncHandler(async (_req: Request, res: Response) => {
    await notificationService.clearHistory();

    res.json({
      success: true,
      data: { cleared: true },
    });
  });
}

export const notificationController = new NotificationController();
