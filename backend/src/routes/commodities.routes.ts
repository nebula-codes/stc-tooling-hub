import { Router } from 'express';
import { commodityController } from '../controllers/index.js';

const router = Router();

router.get('/', commodityController.getAll);
router.get('/prices', commodityController.getPrices);
router.get('/search', commodityController.search);
router.get('/:id', commodityController.getById);
router.get('/:id/prices', commodityController.getPricesById);

export default router;
