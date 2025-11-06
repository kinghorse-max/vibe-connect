const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  toggleFavorite,
  toggleFollow
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users (with filters)
// @access  Private
router.get('/', protect, getUsers);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Public
router.get('/:id', getUserById);

// @route   POST /api/users/:id/favorite
// @desc    Toggle favorite subject
// @access  Private
router.post('/:id/favorite', protect, toggleFavorite);

// @route   POST /api/users/:id/follow
// @desc    Toggle follow user
// @access  Private
router.post('/:id/follow', protect, toggleFollow);

module.exports = router;
