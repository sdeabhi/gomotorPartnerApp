import axios from 'axios';
import { Platform } from 'react-native';
import { useAuthStore } from './auth/useAuthStore';

const API_HOST = Platform.OS === 'android' ? '10.85.49.110' : 'localhost';

const axiosInstance = axios.create({
  baseURL: `http://${API_HOST}:8080/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    console.log('Axios Request:', config.method?.toUpperCase(), config.url, 'Token:', !!token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
