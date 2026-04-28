import axios from 'axios';

const API = axios.create({
  baseURL: 'https://coursemanagementbackend-production.up.railway.app/api', // Railway backend
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error?.response?.data?.message || error.message || 'Unknown API error';
    return Promise.reject(new Error(message));
  }
);

export default API;