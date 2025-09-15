import { Router } from 'express';
import { listUsers, updateUserRole, deactivateUser } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();
router.use(protect, authorize('admin'));
router.get('/', listUsers);
router.patch('/:id/role', updateUserRole);
router.patch('/:id/deactivate', deactivateUser);

export default router;