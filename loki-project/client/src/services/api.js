import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  getCurrentUser: () => api.get('/auth/current'),
  logout: () => api.get('/auth/logout'),
};

export const searchAPI = {
  getTopSearches: () => api.get('/api/top-searches'),
  search: (term) => api.post('/api/search', { term }),
  getHistory: () => api.get('/api/history'),
};

export default api;
