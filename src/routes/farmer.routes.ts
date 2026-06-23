import { Router } from 'express';
import { getFarmers, createFarmer, updateFarmer } from '../controllers/farmer.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', getFarmers);
router.post('/', createFarmer);
router.put('/:id', updateFarmer);

export default router;
