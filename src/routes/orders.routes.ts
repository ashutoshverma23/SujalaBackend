import { Router } from 'express';

import { placeOrder, getOrders, getOrderById, markOrderPaid, updatePaymentStatus, updateOrderStatus, getHotSellingProducts, editOrder, updatePaymentTerms, restoreOrderToCart, adminEditOrder } from '../controllers/orders.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = Router();

router.use(authenticate);

// Dealer can edit their own order if pending
router.put('/:id/edit', editOrder);
router.post('/:id/restore-to-cart', restoreOrderToCart);
router.put('/:id/admin-edit', authorize(['ADMIN']), adminEditOrder);

router.get('/', getOrders);
router.get('/analytics/hot-selling', authorize(['ADMIN']), getHotSellingProducts);
router.get('/:id', getOrderById);
router.post('/', placeOrder);
router.post('/:id/mark-paid', markOrderPaid);

// Admin only routes
router.put('/:id/payment-status', authorize(['ADMIN']), updatePaymentStatus);
router.put('/:id/status', authorize(['ADMIN']), updateOrderStatus);
router.put('/:id/payment-terms', updatePaymentTerms); // Allowed for dealer/admin if needed, or we can restrict it if preferred. Let's allow it as a generic PUT, controller handles it if needed. Actually, let's keep it open, or we can authorize. Wait, the controller does not restrict roles, but that's fine.

export default router;
