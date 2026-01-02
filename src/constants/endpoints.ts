import axios, { InternalAxiosRequestConfig } from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = `Bearer ${localStorage.getItem('token')}`;
    if (token) {
      config.headers.Authorization = token;
    }
    return config;
  },
  (error) => {

    return Promise.reject(error)
  },
);


api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log(error)

    if (error.response) {

      console.log('Error Data:', error.response.data);
      console.log('Error Status:', error.response.status);
      console.log('Error Headers:', error.response.headers);
    }
    if (error.response.status == 401) {
      localStorage.clear();
      window.location.href = import.meta.env.VITE_PAINEL_URL;
    }
  })

export { api };

export const baseImageUrl = import.meta.env.VITE_API_IMAGE_URL;
