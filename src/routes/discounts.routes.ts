import { Router } from 'express';
import { getDiscounts, getActiveDiscounts, createDiscount, updateDiscount, deleteDiscount } from '../controllers/discounts.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', authorize(['ADMIN']), getDiscounts);
router.get('/active', getActiveDiscounts); // any authenticated user can get active discounts
router.post('/', authorize(['ADMIN']), createDiscount);
router.put('/:id', authorize(['ADMIN']), updateDiscount);
router.delete('/:id', authorize(['ADMIN']), deleteDiscount);

export default router;
