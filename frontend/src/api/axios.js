import axios from 'axios';
import { toast } from 'react-toastify';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common responses
api.interceptors.response.use(
  (response) => {
    // Handle successful responses
    if (response.data.message && response.config.method !== 'get') {
      // Show success message for non-GET requests that have a message
      const message = response.data.message;
      if (message && !message.toLowerCase().includes('token')) {
        toast.success(message);
      }
    }
    return response;
  },
  (error) => {
    // Handle error responses
    const { response } = error;
    
    if (response) {
      const { status, data } = response;
      const message = data.message || 'An error occurred';
      
      switch (status) {
        case 401:
          // Unauthorized - token expired or invalid
          if (message.toLowerCase().includes('token')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Only redirect if not already on login page
            if (!window.location.pathname.includes('/login')) {
              toast.error('Session expired. Please login again.');
              window.location.href = '/login';
            }
          } else {
            toast.error(message);
          }
          break;
          
        case 403:
          // Forbidden - insufficient permissions
          toast.error(message || 'Access denied. Insufficient permissions.');
          break;
          
        case 404:
          // Not found
          if (!message.toLowerCase().includes('not found')) {
            toast.error(message);
          }
          break;
          
        case 400:
          // Bad request - validation errors
          if (data.errors && Array.isArray(data.errors)) {
            // Show first validation error
            toast.error(data.errors[0].msg || data.errors[0]);
          } else {
            toast.error(message);
          }
          break;
          
        case 429:
          // Rate limiting
          toast.error('Too many requests. Please try again later.');
          break;
          
        case 500:
        case 502:
        case 503:
        case 504:
          // Server errors
          toast.error('Server error. Please try again later.');
          break;
          
        default:
          toast.error(message);
      }
    } else if (error.request) {
      // Network error - no response received
      if (error.code === 'ECONNABORTED') {
        toast.error('Request timeout. Please check your connection.');
      } else {
        toast.error('Network error. Please check your internet connection.');
      }
    } else {
      // Other errors
      toast.error('An unexpected error occurred.');
    }
    
    return Promise.reject(error);
  }
);

// API methods
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
};

export const stockAPI = {
  getStocks: (params) => api.get('/stocks', { params }),
  getStock: (id) => api.get(`/stocks/${id}`),
  getSectors: () => api.get('/stocks/sectors'),
};

export const tradeAPI = {
  buyStock: (data) => api.post('/trade/buy', data),
  sellStock: (data) => api.post('/trade/sell', data),
};

export const portfolioAPI = {
  getPortfolio: () => api.get('/portfolio'),
  getHoldings: () => api.get('/portfolio/holdings'),
};

export const watchlistAPI = {
  getWatchlist: () => api.get('/watchlist'),
  addToWatchlist: (stockId) => api.post(`/watchlist/${stockId}`),
  removeFromWatchlist: (stockId) => api.delete(`/watchlist/${stockId}`),
  clearWatchlist: () => api.delete('/watchlist'),
};

export const transactionAPI = {
  getTransactions: (params) => api.get('/transactions', { params }),
  getTransactionStats: () => api.get('/transactions/stats'),
  getTransaction: (id) => api.get(`/transactions/${id}`),
};

export const adminAPI = {
  getDashboardStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  getUser: (id) => api.get(`/admin/users/${id}`),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  createStock: (stockData) => api.post('/admin/stocks', stockData),
  updateStock: (id, stockData) => api.put(`/admin/stocks/${id}`, stockData),
  deleteStock: (id) => api.delete(`/admin/stocks/${id}`),
};

// Health check
export const healthAPI = {
  check: () => api.get('/health', { baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000' })
};

export default api;