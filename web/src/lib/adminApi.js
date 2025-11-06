import apiClient from './api';

export const adminApi = {
  // Dashboard Stats
  getDashboardStats: () => apiClient.get('/admin/stats'),
  getSystemHealth: () => apiClient.get('/admin/health'),
  getOnlineUsers: () => apiClient.get('/admin/online-users'),
  getRecentActivities: (params) => apiClient.get('/admin/activities', { params }),
  getActivityStats: () => apiClient.get('/admin/activity-stats'),

  // User Management
  getAllUsers: (params) => apiClient.get('/admin/users', { params }),
  getUserDetails: (id) => apiClient.get(`/admin/users/${id}`),
  updateUserStatus: (id, data) => apiClient.patch(`/admin/users/${id}/status`, data),
  deleteUser: (id) => apiClient.delete(`/admin/users/${id}`),

  // Post Management
  getAllPosts: (params) => apiClient.get('/admin/posts', { params }),
  deletePost: (id) => apiClient.delete(`/admin/posts/${id}`),

  // Booking Management
  getAllBookings: (params) => apiClient.get('/admin/bookings', { params })
};
