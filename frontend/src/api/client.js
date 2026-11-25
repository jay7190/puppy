import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pawnest_admin_token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export const getBreeds = () => api.get('/breeds/');
export const getPuppies = (params = {}) => api.get('/puppies/', { params });
export const getFeaturedPuppies = () => api.get('/puppies/featured/');
export const getPuppy = (id) => api.get(`/puppies/${id}/`);
export const createEnquiry = (data) => api.post('/enquiries/', data);
export const getTestimonials = () => api.get('/testimonials/');

// Admin API
export const loginAdmin = (credentials) => api.post('/auth/login/', credentials);
export const verifyAdmin = () => api.get('/auth/verify/');
export const getAdminOverview = () => api.get('/puppies/admin_overview/');
export const getEnquiries = (params = {}) => api.get('/enquiries/', { params });
export const updateEnquiry = (id, data) => api.patch(`/enquiries/${id}/`, data);
export const createPuppy = (data) => api.post('/puppies/', data);
export const updatePuppy = (id, data) => api.patch(`/puppies/${id}/`, data);
export const deletePuppy = (id) => api.delete(`/puppies/${id}/`);

export default api;
