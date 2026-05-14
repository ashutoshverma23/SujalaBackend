import { Router } from 'express';
import { getStores, createStore } from '../controllers/store.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', getStores);
router.post('/', createStore);

export default router;
