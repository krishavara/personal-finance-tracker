import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.MONGO_URI || '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pft_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('pft_token')) {
      localStorage.removeItem('pft_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const errMsg = (e) => e.response?.data?.message || e.message || 'Something went wrong';
export default api;
