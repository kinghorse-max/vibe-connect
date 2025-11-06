const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'User not found'
        });
      }

      next();
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, token failed'
      });
    }
  } catch (error) {
    next(error);
  }
};

// Restrict to specific user types
exports.authorize = (...userTypes) => {
  return (req, res, next) => {
    if (!userTypes.includes(req.user.userType)) {
      return res.status(403).json({
        success: false,
        message: `User type ${req.user.userType} is not authorized to access this route`
      });
    }
    next();
  };
};

// Check if user is subject (service provider)
exports.isSubject = (req, res, next) => {
  if (req.user.userType !== 'subject') {
    return res.status(403).json({
      success: false,
      message: 'Only subjects can access this route'
    });
  }
  next();
};

// Check if user is regular user (not subject)
exports.isRegularUser = (req, res, next) => {
  if (req.user.userType !== 'user') {
    return res.status(403).json({
      success: false,
      message: 'Only regular users can access this route'
    });
  }
  next();
};
