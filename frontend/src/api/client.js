import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';
const API_BASE_URL = rawApiUrl.endsWith('/api/v1') 
  ? rawApiUrl 
  : `${rawApiUrl.replace(/\/+$/, '')}/api/v1`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: inject Bearer token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pawnest_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interceptor: handle token expiration
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('pawnest_refresh_token');
      if (refreshToken) {
        try {
          const res = await axios.post(`${API_BASE_URL}/accounts/token/refresh/`, {
            refresh: refreshToken,
          });
          const newAccess = res.data.access;
          localStorage.setItem('pawnest_access_token', newAccess);
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return api(originalRequest);
        } catch (refreshErr) {
          localStorage.removeItem('pawnest_access_token');
          localStorage.removeItem('pawnest_refresh_token');
          window.location.href = '/admin/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Endpoints
export const getBreeds = (params = {}) => api.get('/breeds/', { params });
export const getPuppies = (params = {}) => api.get('/puppies/', { params });
export const getFeaturedPuppies = () => api.get('/puppies/featured/');
export const getPuppy = (slug) => api.get(`/puppies/${slug}/`);
export const getRelatedPuppies = (slug) => api.get(`/puppies/${slug}/related/`);
export const createEnquiry = (data) => api.post('/enquiries/', data);
export const getTestimonials = () => api.get('/testimonials/');
export const getGallery = (params = {}) => api.get('/gallery/', { params });
export const getFAQs = (params = {}) => api.get('/faqs/', { params });
export const getSiteSettings = () => api.get('/settings/');

// Admin & Staff Endpoints
export const loginJWT = (credentials) => api.post('/accounts/token/', credentials);
export const getProfile = () => api.get('/accounts/me/');
export const getAdminStats = () => api.get('/puppies/admin_stats/');
export const getAdminOverview = getAdminStats;
export const togglePuppyStatus = (slug, status) => api.post(`/puppies/${slug}/toggle_status/`, { status });
export const createPuppy = (data) => api.post('/puppies/', data);
export const updatePuppy = (slug, data) => api.patch(`/puppies/${slug}/`, data);
export const deletePuppy = (slug) => api.delete(`/puppies/${slug}/`);
export const getEnquiries = (params = {}) => api.get('/enquiries/', { params });
export const updateEnquiry = (id, data) => api.patch(`/enquiries/${id}/`, data);
export const deleteEnquiry = (id) => api.delete(`/enquiries/${id}/`);
export const exportEnquiriesCSV = () => `${API_BASE_URL}/enquiries/export_csv/`;

// Content Management Endpoints
export const createTestimonial = (data) => api.post('/testimonials/', data);
export const updateTestimonial = (id, data) => api.patch(`/testimonials/${id}/`, data);
export const deleteTestimonial = (id) => api.delete(`/testimonials/${id}/`);

export const createGalleryItem = (data) => api.post('/gallery/', data);
export const updateGalleryItem = (id, data) => api.patch(`/gallery/${id}/`, data);
export const deleteGalleryItem = (id) => api.delete(`/gallery/${id}/`);

export const createFAQ = (data) => api.post('/faqs/', data);
export const updateFAQ = (id, data) => api.patch(`/faqs/${id}/`, data);
export const deleteFAQ = (id) => api.delete(`/faqs/${id}/`);

export const updateSiteSettings = (data) => api.put('/settings/', data);

export const createPuppyImage = (data) => api.post('/puppy-images/', data);
export const deletePuppyImage = (id) => api.delete(`/puppy-images/${id}/`);

export default api;
