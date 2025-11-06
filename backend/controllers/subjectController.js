const User = require('../models/User');
const Post = require('../models/Post');
const Review = require('../models/Review');

// @desc    Get all subjects with filters
// @route   GET /api/subjects
// @access  Public
exports.getSubjects = async (req, res, next) => {
  try {
    const { subjectType, city, minRating, isAvailable } = req.query;
    
    let query = { userType: 'subject' };
    
    if (subjectType) query.subjectType = subjectType;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (minRating) query.rating = { $gte: parseFloat(minRating) };
    if (isAvailable === 'true') query.isAvailable = true;

    const subjects = await User.find(query)
      .select('-password')
      .sort('-rating -reviewCount')
      .limit(50);

    res.json({
      success: true,
      count: subjects.length,
      subjects
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get subject profile with posts and reviews
// @route   GET /api/subjects/:id
// @access  Public
exports.getSubjectProfile = async (req, res, next) => {
  try {
    const subject = await User.findById(req.params.id)
      .select('-password')
      .populate('followers', 'name avatar');

    if (!subject || subject.userType !== 'subject') {
      return res.status(404).json({
        success: false,
        message: 'Subject not found'
      });
    }

    // Get subject's posts
    const posts = await Post.find({ author: subject._id, isActive: true })
      .sort('-createdAt')
      .limit(20);

    // Get subject's reviews
    const reviews = await Review.find({ subject: subject._id })
      .populate('user', 'name avatar')
      .sort('-createdAt')
      .limit(10);

    res.json({
      success: true,
      subject,
      posts,
      reviews
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update subject availability
// @route   PUT /api/subjects/availability
// @access  Private (Subject only)
exports.updateAvailability = async (req, res, next) => {
  try {
    const { isAvailable } = req.body;

    const subject = await User.findByIdAndUpdate(
      req.user._id,
      { isAvailable },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      subject
    });
  } catch (error) {
    next(error);
  }
};
