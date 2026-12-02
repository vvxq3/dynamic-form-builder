import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Form APIs
export const formAPI = {
  getAll: () => api.get('/forms'),
  getById: (id) => api.get(`/forms/${id}`),
  getByUrl: (uniqueUrl) => api.get(`/forms/url/${uniqueUrl}`),
  create: (data) => api.post('/forms', data),
  update: (id, data) => api.put(`/forms/${id}`, data),
  delete: (id) => api.delete(`/forms/${id}`),
};

// Response APIs
export const responseAPI = {
  submit: (data) => api.post('/responses', data),
  getByFormId: (formId) => api.get(`/responses/form/${formId}`),
  delete: (id) => api.delete(`/responses/${id}`),
};

export default api;
