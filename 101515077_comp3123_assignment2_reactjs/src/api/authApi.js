import axiosClient from './axiosClient';

export const signup = (payload) =>
  axiosClient.post('/user/signup', payload);

export const login = (payload) =>
  axiosClient.post('/user/login', payload);
