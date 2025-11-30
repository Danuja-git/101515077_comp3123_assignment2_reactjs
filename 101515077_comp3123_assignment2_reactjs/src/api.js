// src/api.js
import axios from 'axios';

// Axios instance with correct base URL
const api = axios.create({
  baseURL:
    process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api/v1',
});

// ---------- AUTH ----------
export const signup = (data) => api.post('/user/signup', data);

export const login = (data) => api.post('/user/login', data);

// ---------- EMPLOYEES ----------
export const getEmployees = (token) =>
  api.get('/emp/employees', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const searchEmployees = (params, token) =>
  api.get('/emp/employees/search', {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });

// …you can add create/update/delete here later…

export default api;
