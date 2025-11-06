import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Subjects API
export const subjectsApi = {
  getAll: (params) => api.get('/subjects', { params }),
  getById: (id) => api.get(`/subjects/${id}`),
  updateAvailability: (isAvailable) => api.put('/subjects/availability', { isAvailable }),
};

// Posts API
export const postsApi = {
  getAll: (params) => api.get('/posts', { params }),
  getById: (id) => api.get(`/posts/${id}`),
  create: (data) => api.post('/posts', data),
  update: (id, data) => api.put(`/posts/${id}`, data),
  delete: (id) => api.delete(`/posts/${id}`),
  like: (id) => api.post(`/posts/${id}/like`),
};

// Bookings API
export const bookingsApi = {
  create: (data) => api.post('/bookings', data),
  getUserBookings: (status) => api.get('/bookings/user', { params: { status } }),
  getSubjectBookings: (status) => api.get('/bookings/subject', { params: { status } }),
  getById: (id) => api.get(`/bookings/${id}`),
  updateStatus: (id, status) => api.put(`/bookings/${id}/status`, { status }),
  cancel: (id, reason) => api.put(`/bookings/${id}/cancel`, { cancellationReason: reason }),
};

// Reviews API
export const reviewsApi = {
  create: (data) => api.post('/reviews', data),
  getAll: (params) => api.get('/reviews', { params }),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`),
  addResponse: (id, text) => api.post(`/reviews/${id}/response`, { text }),
};

// Messages API
export const messagesApi = {
  send: (data) => api.post('/messages', data),
  getChatList: () => api.get('/messages/chats'),
  getMessages: (chatId) => api.get(`/messages/${chatId}`),
  markAsRead: (chatId) => api.put(`/messages/${chatId}/read`),
};

// Users API
export const usersApi = {
  getAll: (params) => api.get('/users', { params }),
  getById: (id) => api.get(`/users/${id}`),
  toggleFavorite: (id) => api.post(`/users/${id}/favorite`),
  toggleFollow: (id) => api.post(`/users/${id}/follow`),
};

export default api;
