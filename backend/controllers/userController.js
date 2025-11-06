const User = require('../models/User');

// @desc    Get all users with filters
// @route   GET /api/users
// @access  Private
exports.getUsers = async (req, res, next) => {
  try {
    const { userType, subjectType, city, search } = req.query;
    
    let query = {};
    
    if (userType) query.userType = userType;
    if (subjectType) query.subjectType = subjectType;
    if (city) query['location.city'] = new RegExp(city, 'i');
    if (search) {
      query.$or = [
        { name: new RegExp(search, 'i') },
        { bio: new RegExp(search, 'i') }
      ];
    }

    const users = await User.find(query)
      .select('-password')
      .sort('-createdAt')
      .limit(50);

    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Public
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('followers', 'name avatar')
      .populate('following', 'name avatar');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle favorite subject
// @route   POST /api/users/:id/favorite
// @access  Private
exports.toggleFavorite = async (req, res, next) => {
  try {
    const subjectId = req.params.id;
    const user = await User.findById(req.user._id);

    const index = user.favorites.indexOf(subjectId);
    
    if (index > -1) {
      user.favorites.splice(index, 1);
    } else {
      user.favorites.push(subjectId);
    }

    await user.save();

    res.json({
      success: true,
      favorites: user.favorites,
      isFavorited: index === -1
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle follow user
// @route   POST /api/users/:id/follow
// @access  Private
exports.toggleFollow = async (req, res, next) => {
  try {
    const targetUserId = req.params.id;
    const currentUser = await User.findById(req.user._id);
    const targetUser = await User.findById(targetUserId);

    if (!targetUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const followingIndex = currentUser.following.indexOf(targetUserId);
    const followerIndex = targetUser.followers.indexOf(req.user._id);

    if (followingIndex > -1) {
      // Unfollow
      currentUser.following.splice(followingIndex, 1);
      targetUser.followers.splice(followerIndex, 1);
    } else {
      // Follow
      currentUser.following.push(targetUserId);
      targetUser.followers.push(req.user._id);
    }

    await currentUser.save();
    await targetUser.save();

    res.json({
      success: true,
      isFollowing: followingIndex === -1
    });
  } catch (error) {
    next(error);
  }
};
