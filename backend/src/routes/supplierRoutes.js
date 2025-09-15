import { Router } from 'express';
import { createSupplier, getSuppliers, getSupplier, updateSupplier, deleteSupplier } from '../controllers/supplierController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.route('/')
  .get(getSuppliers)
  .post(authorize('admin','manager'), createSupplier);

router.route('/:id')
  .get(getSupplier)
  .put(authorize('admin','manager'), updateSupplier)
  .delete(authorize('admin'), deleteSupplier);

export default router;
