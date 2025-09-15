import { Router } from 'express';
import { inventorySummary, lowStock } from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/summary', inventorySummary);
router.get('/low-stock', lowStock);

export default router;
