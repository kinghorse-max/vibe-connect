const express = require('express');
const router = express.Router();
const {
  getSubjects,
  getSubjectProfile,
  updateAvailability
} = require('../controllers/subjectController');
const { protect, isSubject } = require('../middleware/auth');

// @route   GET /api/subjects
// @desc    Get all subjects (service providers)
// @access  Public
router.get('/', getSubjects);

// @route   GET /api/subjects/:id
// @desc    Get subject profile with posts and reviews
// @access  Public
router.get('/:id', getSubjectProfile);

// @route   PUT /api/subjects/availability
// @desc    Update subject availability status
// @access  Private (Subject only)
router.put('/availability', protect, isSubject, updateAvailability);

module.exports = router;
