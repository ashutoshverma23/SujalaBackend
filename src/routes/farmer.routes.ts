import { Router } from 'express';
import { getFarmers, createFarmer } from '../controllers/farmer.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', getFarmers);
router.post('/', createFarmer);

export default router;
