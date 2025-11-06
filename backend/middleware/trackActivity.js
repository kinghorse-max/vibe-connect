const User = require('../models/User');

// Middleware to track user activity
exports.trackActivity = async (req, res, next) => {
  try {
    if (req.user && req.user._id) {
      // Update lastActive timestamp
      await User.findByIdAndUpdate(req.user._id, {
        lastActive: new Date()
      });
    }
  } catch (error) {
    // Don't block the request if tracking fails
    console.error('Activity tracking error:', error);
  }
  next();
};
