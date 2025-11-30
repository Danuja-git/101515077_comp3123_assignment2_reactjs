import axiosClient from './axiosClient';

export const getEmployees = () =>
  axiosClient.get('/emp/employees');

export const searchEmployees = (params) =>
  axiosClient.get('/emp/employees/search', { params });

export const getEmployeeById = (id) =>
  axiosClient.get(`/emp/employees/${id}`);

export const createEmployee = (formData) =>
  axiosClient.post('/emp/employees', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const updateEmployee = (id, formData) =>
  axiosClient.put(`/emp/employees/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const deleteEmployee = (id) =>
  axiosClient.delete('/emp/employees', { params: { eid: id } });
