import { Router } from 'express';
import { getUsers, createUser, updateUserStatus, getMe, updateMe, getKyc, updateKyc, getUserKyc, updateUserKyc, updateUserPassword } from '../controllers/user.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = Router();

// Routes accessible by any authenticated user
router.get('/me', authenticate, getMe);
router.put('/me', authenticate, updateMe);
router.get('/me/kyc', authenticate, getKyc);
router.put('/me/kyc', authenticate, updateKyc);

// Routes restricted to ADMIN
router.use(authenticate, authorize(['ADMIN']));

router.get('/', getUsers);
router.post('/', createUser);
router.put('/:id/status', updateUserStatus);
router.get('/:id/kyc', getUserKyc);
router.put('/:id/kyc', updateUserKyc);
router.put('/:id/password', updateUserPassword);

export default router;
