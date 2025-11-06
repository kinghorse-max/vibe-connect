const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const {
  getDashboardStats,
  getAllUsers,
  getUserDetails,
  updateUserStatus,
  deleteUser,
  getAllPosts,
  deletePost,
  getAllBookings,
  getSystemHealth,
  getOnlineUsers,
  getRecentActivities,
  getActivityStats
} = require('../controllers/adminController');

// All routes require admin authentication
router.use(adminAuth);

// Dashboard & Analytics
router.get('/stats', getDashboardStats);
router.get('/health', getSystemHealth);
router.get('/online-users', getOnlineUsers);
router.get('/activities', getRecentActivities);
router.get('/activity-stats', getActivityStats);

// User Management
router.get('/users', getAllUsers);
router.get('/users/:id', getUserDetails);
router.patch('/users/:id/status', updateUserStatus);
router.delete('/users/:id', deleteUser);

// Post Management
router.get('/posts', getAllPosts);
router.delete('/posts/:id', deletePost);

// Booking Management
router.get('/bookings', getAllBookings);

module.exports = router;
