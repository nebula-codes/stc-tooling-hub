import { Router } from 'express';
import healthRoutes from './health.routes.js';
import commoditiesRoutes from './commodities.routes.js';
import locationsRoutes from './locations.routes.js';
import webhooksRoutes from './webhooks.routes.js';
import notificationsRoutes from './notifications.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/commodities', commoditiesRoutes);
router.use('/locations', locationsRoutes);
router.use('/webhooks', webhooksRoutes);
router.use('/notifications', notificationsRoutes);

// Placeholder routes - will be implemented in Phase 5
router.get('/vehicles', (_req, res) => {
  res.json({ success: true, message: 'Vehicles endpoint - coming in Phase 5' });
});

router.get('/mining', (_req, res) => {
  res.json({ success: true, message: 'Mining endpoint - coming in Phase 5' });
});

export default router;
