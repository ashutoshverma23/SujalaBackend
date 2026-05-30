import { Router } from 'express';
import { getCatalogueData, updatePrices, updateProductGst } from '../controllers/product.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/catalogue', getCatalogueData);
router.put('/catalogue', authenticate, authorize(['ADMIN']), updatePrices);
router.put('/:id/gst', authenticate, authorize(['ADMIN']), updateProductGst);

export default router;
