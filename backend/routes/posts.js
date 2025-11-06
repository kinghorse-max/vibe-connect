const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost
} = require('../controllers/postController');
const { protect, isSubject } = require('../middleware/auth');

// @route   POST /api/posts
// @desc    Create new post
// @access  Private (Subject only)
router.post('/', protect, isSubject, [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('price.amount').isNumeric().withMessage('Price amount must be a number')
], createPost);

// @route   GET /api/posts
// @desc    Get all posts with filters
// @access  Public
router.get('/', getPosts);

// @route   GET /api/posts/:id
// @desc    Get post by ID
// @access  Public
router.get('/:id', getPostById);

// @route   PUT /api/posts/:id
// @desc    Update post
// @access  Private (Subject only)
router.put('/:id', protect, isSubject, updatePost);

// @route   DELETE /api/posts/:id
// @desc    Delete post
// @access  Private (Subject only)
router.delete('/:id', protect, isSubject, deletePost);

// @route   POST /api/posts/:id/like
// @desc    Toggle like on post
// @access  Private
router.post('/:id/like', protect, likePost);

module.exports = router;
