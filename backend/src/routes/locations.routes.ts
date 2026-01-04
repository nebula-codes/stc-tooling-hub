import { Router } from 'express';
import { locationController } from '../controllers/index.js';

const router = Router();

router.get('/', locationController.getAll);
router.get('/star-systems', locationController.getStarSystems);
router.get('/planets', locationController.getPlanets);
router.get('/moons', locationController.getMoons);
router.get('/cities', locationController.getCities);
router.get('/stations', locationController.getStations);
router.get('/terminals', locationController.getTerminals);
router.get('/terminals/search', locationController.searchTerminals);
router.get('/terminals/:id', locationController.getTerminalById);

export default router;
