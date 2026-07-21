import axios from 'axios';
import { API_URL } from './api';

const clienteAxios = axios.create({
    baseURL: API_URL
});

export default clienteAxios;