
import axios from 'axios';

const api = axios.create({
  baseURL:
    process.env.REACT_APP_API_BASE_URL || 'http://localhost:3000/api/v1',
});

export const signup = (data) => api.post('/user/signup', data);

export const login = (data) => api.post('/user/login', data);

export const getEmployees = (token) =>
  api.get('/emp/employees', {
    headers: { Authorization: `Bearer ${token}` },
  });

export const searchEmployees = (params, token) =>
  api.get('/emp/employees/search', {
    params,
    headers: { Authorization: `Bearer ${token}` },
  });


export default api;
