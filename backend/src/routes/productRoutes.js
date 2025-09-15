import { Router } from 'express';
import { createProduct, getProducts, getProduct, updateProduct, deleteProduct } from '../controllers/productController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.route('/')
  .get(getProducts)
  .post(authorize('admin','manager'), createProduct);

router.route('/:id')
  .get(getProduct)
  .put(authorize('admin','manager'), updateProduct)
  .delete(authorize('admin'), deleteProduct);

export default router;
