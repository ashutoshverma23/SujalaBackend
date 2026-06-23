import { Router } from 'express';
import { getStores, createStore, getStoreVisits, createStoreVisit, updateStore } from '../controllers/store.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', getStores);
router.post('/', createStore);
router.put('/:id', updateStore);
router.get('/:id/visits', getStoreVisits);
router.post('/:id/visits', createStoreVisit);

export default router;
