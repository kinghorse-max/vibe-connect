const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  createBooking,
  getUserBookings,
  getSubjectBookings,
  getBookingById,
  updateBookingStatus,
  cancelBooking
} = require('../controllers/bookingController');
const { protect, isSubject } = require('../middleware/auth');

// @route   POST /api/bookings
// @desc    Create new booking
// @access  Private
router.post('/', protect, [
  body('subject').notEmpty().withMessage('Subject ID is required'),
  body('eventType').notEmpty().withMessage('Event type is required'),
  body('eventDate').notEmpty().withMessage('Event date is required'),
  body('eventTime').notEmpty().withMessage('Event time is required'),
  body('price').isNumeric().withMessage('Price must be a number')
], createBooking);

// @route   GET /api/bookings/user
// @desc    Get current user's bookings
// @access  Private
router.get('/user', protect, getUserBookings);

// @route   GET /api/bookings/subject
// @desc    Get bookings for current subject
// @access  Private (Subject only)
router.get('/subject', protect, isSubject, getSubjectBookings);

// @route   GET /api/bookings/:id
// @desc    Get booking by ID
// @access  Private
router.get('/:id', protect, getBookingById);

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status (accept/reject/complete)
// @access  Private (Subject only)
router.put('/:id/status', protect, isSubject, updateBookingStatus);

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel booking
// @access  Private
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
