const { Router } = require('express');
const authMiddleware = require('../middleware/auth');
const {
  searchProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const router = Router();

// Public routes
router.get('/search', searchProducts);
router.get('/:id', getProductById);

// Protected routes (require JWT)
router.post('/', authMiddleware, createProduct);
router.put('/:id', authMiddleware, updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);

module.exports = router;
