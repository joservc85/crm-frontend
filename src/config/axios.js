import axios from 'axios';
import { API_URL } from './api';

const clienteAxios = axios.create({
    baseURL: API_URL
});

clienteAxios.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

export default clienteAxios;