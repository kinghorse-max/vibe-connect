import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Set axios defaults
axios.defaults.baseURL = API_URL;

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      loading: false,
      error: null,

      // Set auth token in axios headers
      setAuthToken: (token) => {
        if (token) {
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
          delete axios.defaults.headers.common['Authorization'];
        }
      },

      // Register
      register: async (userData) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post('/auth/register', userData);
          const { token, user } = response.data;
          
          set({ user, token, loading: false });
          get().setAuthToken(token);
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Registration failed';
          set({ error: message, loading: false });
          return { success: false, error: message };
        }
      },

      // Login
      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post('/auth/login', credentials);
          const { token, user } = response.data;
          
          set({ user, token, loading: false });
          get().setAuthToken(token);
          
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Login failed';
          set({ error: message, loading: false });
          return { success: false, error: message };
        }
      },

      // Logout
      logout: () => {
        set({ user: null, token: null });
        get().setAuthToken(null);
      },

      // Update profile
      updateProfile: async (updates) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.put('/auth/profile', updates);
          set({ user: response.data.user, loading: false });
          return { success: true };
        } catch (error) {
          const message = error.response?.data?.message || 'Update failed';
          set({ error: message, loading: false });
          return { success: false, error: message };
        }
      },

      // Get current user
      getCurrentUser: async () => {
        const token = get().token;
        if (!token) return;

        set({ loading: true });
        try {
          get().setAuthToken(token);
          const response = await axios.get('/auth/me');
          set({ user: response.data.user, loading: false });
        } catch (error) {
          set({ user: null, token: null, loading: false });
          get().setAuthToken(null);
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);
