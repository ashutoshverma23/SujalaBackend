import { Router } from 'express';
import { getPriceLists, createPriceList, updatePriceList, deletePriceList } from '../controllers/priceList.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

// Get all price lists is available for both DEALER and ADMIN
router.get('/', getPriceLists);

// Admin-only management endpoints
router.post('/', authorize(['ADMIN']), createPriceList);
router.put('/:id', authorize(['ADMIN']), updatePriceList);
router.delete('/:id', authorize(['ADMIN']), deletePriceList);

export default router;
