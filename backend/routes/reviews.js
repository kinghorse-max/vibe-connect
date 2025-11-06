const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createReview,
  getReviews,
  updateReview,
  deleteReview,
  addResponse
} = require('../controllers/reviewController');
const { protect, isSubject } = require('../middleware/auth');

// @route   POST /api/reviews
// @desc    Create review for subject
// @access  Private
router.post('/', protect, [
  body('subject').notEmpty().withMessage('Subject ID is required'),
  body('booking').notEmpty().withMessage('Booking ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
], createReview);

// @route   GET /api/reviews
// @desc    Get reviews (filtered by subject)
// @access  Public
router.get('/', getReviews);

// @route   PUT /api/reviews/:id
// @desc    Update review
// @access  Private
router.put('/:id', protect, updateReview);

// @route   DELETE /api/reviews/:id
// @desc    Delete review
// @access  Private
router.delete('/:id', protect, deleteReview);

// @route   POST /api/reviews/:id/response
// @desc    Add response to review (subject only)
// @access  Private (Subject only)
router.post('/:id/response', protect, isSubject, addResponse);

module.exports = router;
