import API from './api';

export const register = async (userData) => {
  return await API.post('/auth/register', userData);
};

export const login = async (credentials) => {
  return await API.post('/auth/login', credentials);
};
