import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_BASE_URL || '';

export const api = axios.create({
  baseURL,
  headers: { Accept: 'application/json' }
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('TOKEN');
    if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
