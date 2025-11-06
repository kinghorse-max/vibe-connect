const User = require('../models/User');
const Post = require('../models/Post');
const Booking = require('../models/Booking');
const Review = require('../models/Review');
const Message = require('../models/Message');
const Activity = require('../models/Activity');

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    // Count totals
    const totalUsers = await User.countDocuments({ userType: { $ne: 'admin' } });
    const totalProviders = await User.countDocuments({ userType: 'subject' });
    const totalCustomers = await User.countDocuments({ userType: 'user' });
    const totalPosts = await Post.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalReviews = await Review.countDocuments();

    // Booking statistics
    const pendingBookings = await Booking.countDocuments({ status: 'pending' });
    const acceptedBookings = await Booking.countDocuments({ status: 'accepted' });
    const completedBookings = await Booking.countDocuments({ status: 'completed' });
    const cancelledBookings = await Booking.countDocuments({ status: 'cancelled' });

    // Calculate revenue (if bookings have price field)
    const bookingsWithRevenue = await Booking.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const totalRevenue = bookingsWithRevenue.length > 0 ? bookingsWithRevenue[0].total : 0;

    // Recent users (last 7 days)
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const newUsers = await User.countDocuments({ 
      createdAt: { $gte: sevenDaysAgo },
      userType: { $ne: 'admin' }
    });

    // User growth by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const userGrowth = await User.aggregate([
      { 
        $match: { 
          createdAt: { $gte: sixMonthsAgo },
          userType: { $ne: 'admin' }
        } 
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Booking trends by month
    const bookingTrends = await Booking.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Category distribution
    const categoryStats = await User.aggregate([
      { $match: { userType: 'subject', subjectType: { $ne: null } } },
      {
        $group: {
          _id: '$subjectType',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      stats: {
        overview: {
          totalUsers,
          totalProviders,
          totalCustomers,
          totalPosts,
          totalBookings,
          totalReviews,
          totalRevenue,
          newUsers
        },
        bookings: {
          pending: pendingBookings,
          accepted: acceptedBookings,
          completed: completedBookings,
          cancelled: cancelledBookings
        },
        trends: {
          userGrowth,
          bookingTrends,
          categoryStats
        }
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all users with pagination and filters
exports.getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const userType = req.query.userType;
    const search = req.query.search;

    let query = { userType: { $ne: 'admin' } };

    if (userType && userType !== 'all') {
      query.userType = userType;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await User.countDocuments(query);
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get user details
exports.getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('bookings');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get user's posts if subject
    let posts = [];
    if (user.userType === 'subject') {
      posts = await Post.find({ author: user._id });
    }

    // Get user's bookings
    const bookings = await Booking.find({
      $or: [{ user: user._id }, { subject: user._id }]
    }).populate('user subject');

    res.json({
      success: true,
      user,
      posts,
      bookings
    });
  } catch (error) {
    console.error('Get user details error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update user status (ban/unban, verify)
exports.updateUserStatus = async (req, res) => {
  try {
    const { verified, isAvailable } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (typeof verified !== 'undefined') {
      user.verified = verified;
    }

    if (typeof isAvailable !== 'undefined') {
      user.isAvailable = isAvailable;
    }

    await user.save();

    res.json({
      success: true,
      message: 'User status updated',
      user
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete user's posts
    await Post.deleteMany({ author: user._id });

    // Delete user's bookings
    await Booking.deleteMany({ $or: [{ user: user._id }, { subject: user._id }] });

    // Delete user's reviews
    await Review.deleteMany({ $or: [{ user: user._id }, { subject: user._id }] });

    // Delete user's messages
    await Message.deleteMany({ $or: [{ sender: user._id }, { receiver: user._id }] });

    // Delete user
    await user.deleteOne();

    res.json({
      success: true,
      message: 'User and associated data deleted successfully'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all posts with filters
exports.getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const category = req.query.category;

    let query = {};
    if (category && category !== 'all') {
      query.category = category;
    }

    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .populate('author', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get all posts error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.deleteOne();

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const status = req.query.status;

    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const total = await Booking.countDocuments(query);
    const bookings = await Booking.find(query)
      .populate('user', 'name email avatar')
      .populate('subject', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      bookings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get system health
exports.getSystemHealth = async (req, res) => {
  try {
    const dbStatus = require('mongoose').connection.readyState === 1 ? 'connected' : 'disconnected';
    
    res.json({
      success: true,
      health: {
        status: 'operational',
        database: dbStatus,
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        timestamp: new Date()
      }
    });
  } catch (error) {
    console.error('Get system health error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get online users
exports.getOnlineUsers = async (req, res) => {
  try {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    
    const onlineUsers = await User.find({
      lastActive: { $gte: fiveMinutesAgo },
      userType: { $ne: 'admin' }
    })
    .select('name email avatar userType subjectType lastActive')
    .sort({ lastActive: -1 });

    res.json({
      success: true,
      count: onlineUsers.length,
      users: onlineUsers
    });
  } catch (error) {
    console.error('Get online users error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get recent activities
exports.getRecentActivities = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;
    const type = req.query.type;

    let query = {};
    if (type && type !== 'all') {
      query.type = type;
    }

    const total = await Activity.countDocuments(query);
    const activities = await Activity.find(query)
      .populate('user', 'name email avatar userType')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      activities,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get recent activities error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get activity stats
exports.getActivityStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Today's activities
    const todayActivities = await Activity.countDocuments({
      createdAt: { $gte: today }
    });

    // Active users (last 24 hours)
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const activeUsers = await User.countDocuments({
      lastActive: { $gte: oneDayAgo },
      userType: { $ne: 'admin' }
    });

    // Currently online (last 5 minutes)
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const onlineNow = await User.countDocuments({
      lastActive: { $gte: fiveMinutesAgo },
      userType: { $ne: 'admin' }
    });

    // Activity by type (today)
    const activityByType = await Activity.aggregate([
      { $match: { createdAt: { $gte: today } } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Recent logins
    const recentLogins = await Activity.find({ type: 'login' })
      .populate('user', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      stats: {
        todayActivities,
        activeUsers,
        onlineNow,
        activityByType,
        recentLogins
      }
    });
  } catch (error) {
    console.error('Get activity stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
