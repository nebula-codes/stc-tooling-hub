import { Router } from 'express';
import { webhookController } from '../controllers/WebhookController.js';

const router = Router();

router.get('/', webhookController.getAll);
router.get('/:id', webhookController.getById);
router.post('/', webhookController.create);
router.put('/:id', webhookController.update);
router.delete('/:id', webhookController.delete);
router.post('/:id/test', webhookController.test);
router.post('/:id/execute', webhookController.execute);

export default router;
