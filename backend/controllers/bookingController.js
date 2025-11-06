const Booking = require('../models/Booking');
const User = require('../models/User');
const { validationResult } = require('express-validator');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res, next) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const {
      subject,
      eventType,
      eventDate,
      eventTime,
      duration,
      location,
      guests,
      price,
      notes
    } = req.body;

    // Check if subject exists and is available
    const subjectUser = await User.findById(subject);
    if (!subjectUser || subjectUser.userType !== 'subject') {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    if (!subjectUser.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'This service provider is currently unavailable'
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      subject,
      eventType,
      eventDate,
      eventTime,
      duration,
      location,
      guests,
      price,
      notes
    });

    // Populate user and subject details
    await booking.populate('user', 'name email phone avatar');
    await booking.populate('subject', 'name email phone avatar subjectType');

    // Send notification to subject (implement socket.io notification)
    const io = req.app.get('io');
    io.emit(`booking_request_${subject}`, {
      booking,
      message: 'New booking request received'
    });

    res.status(201).json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's bookings
// @route   GET /api/bookings/user
// @access  Private
exports.getUserBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    
    let query = { user: req.user._id };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('subject', 'name avatar subjectType location rating')
      .sort('-createdAt');

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get subject's bookings
// @route   GET /api/bookings/subject
// @access  Private (Subject only)
exports.getSubjectBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    
    let query = { subject: req.user._id };
    if (status) query.status = status;

    const bookings = await Booking.find(query)
      .populate('user', 'name avatar phone location')
      .sort('-createdAt');

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
exports.getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name avatar phone email location')
      .populate('subject', 'name avatar phone email subjectType location rating');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user is authorized to view this booking
    if (
      booking.user._id.toString() !== req.user._id.toString() &&
      booking.subject._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this booking'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private (Subject only)
exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['accepted', 'rejected', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if subject owns this booking
    if (booking.subject.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this booking'
      });
    }

    booking.status = status;
    await booking.save();

    await booking.populate('user', 'name avatar phone');
    await booking.populate('subject', 'name avatar subjectType');

    // Send notification to user
    const io = req.app.get('io');
    io.emit(`booking_update_${booking.user._id}`, {
      booking,
      message: `Booking ${status}`
    });

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
exports.cancelBooking = async (req, res, next) => {
  try {
    const { cancellationReason } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if user owns this booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    booking.status = 'cancelled';
    booking.cancellationReason = cancellationReason;
    await booking.save();

    // Send notification to subject
    const io = req.app.get('io');
    io.emit(`booking_cancelled_${booking.subject}`, {
      booking,
      message: 'Booking cancelled by user'
    });

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    next(error);
  }
};
