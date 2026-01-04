import { Router } from 'express';
import { notificationController } from '../controllers/NotificationController.js';

const router = Router();

// GET /api/notifications - Get paginated notification history (supports ?search=)
router.get('/', notificationController.getHistory);

// GET /api/notifications/statistics - Get notification statistics
router.get('/statistics', notificationController.getStatistics);

// GET /api/notifications/unread-count - Get count of unread notifications
router.get('/unread-count', notificationController.getUnreadCount);

// DELETE /api/notifications - Clear all notification history
router.delete('/', notificationController.clearHistory);

export default router;
