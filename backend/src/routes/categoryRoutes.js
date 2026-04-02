const { Router } = require('express');
const authMiddleware = require('../middleware/auth');
const {
  searchCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController');

const router = Router();

// Public routes
router.get('/search', searchCategories);
router.get('/:id', getCategoryById);

// Protected routes (require JWT)
router.post('/', authMiddleware, createCategory);
router.put('/:id', authMiddleware, updateCategory);
router.delete('/:id', authMiddleware, deleteCategory);

module.exports = router;
