import axios, { AxiosError, type AxiosResponse } from 'axios';
import { tokenService } from './token.service';
import { clearStorage } from './storage.service';

export const api = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
});

/* ================= REQUEST INTERCEPTOR ================= */

api.interceptors.request.use((config) => {
  const token = tokenService.getAccessToken();

  if (token) {
    
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

/* ================= RESPONSE INTERCEPTOR ================= */

api.interceptors.response.use(
  (response: AxiosResponse) => response,

  (error: AxiosError) => {
    if (error.response?.status === 401) {
      clearStorage();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);