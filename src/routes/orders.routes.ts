import { Router } from 'express';
import { placeOrder, getOrders, getOrderById, markOrderPaid, updatePaymentStatus, updateOrderStatus, getHotSellingProducts } from '../controllers/orders.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

router.get('/', getOrders);
router.get('/analytics/hot-selling', authorize(['ADMIN']), getHotSellingProducts);
router.get('/:id', getOrderById);
router.post('/', placeOrder);
router.post('/:id/mark-paid', markOrderPaid);

// Admin only routes
router.put('/:id/payment-status', authorize(['ADMIN']), updatePaymentStatus);
router.put('/:id/status', authorize(['ADMIN']), updateOrderStatus);

export default router;
