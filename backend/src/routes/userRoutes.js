const { Router } = require('express');
const authMiddleware = require('../middleware/auth');
const {
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  generateToken,
} = require('../controllers/userController');

const router = Router();

// Public routes
router.get('/:id', getUserById);
router.post('/', createUser);
router.post('/token', generateToken);

// Protected routes (require JWT)
router.put('/:id', authMiddleware, updateUser);
router.delete('/:id', authMiddleware, deleteUser);

module.exports = router;
