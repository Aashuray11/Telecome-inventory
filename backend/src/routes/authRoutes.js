import { Router } from 'express';
import { register, login, me } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', register); // In production you might restrict this to admin only
router.post('/login', login);
router.get('/me', protect, me);

export default router;
