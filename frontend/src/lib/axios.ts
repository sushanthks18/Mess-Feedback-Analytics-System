import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const apiURL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
console.log('🔗 API Base URL:', apiURL);

const api = axios.create({
    baseURL: apiURL,
    withCredentials: true,
});

api.interceptors.request.use((config) => {
    console.log('📤 Making request to:', (config.baseURL || '') + (config.url || ''));
    const token = useAuthStore.getState().user?.token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => {
        console.log('✅ Response received:', response.status);
        return response;
    },
    (error) => {
        console.error('❌ Request failed:', error.message);
        if (error.response) {
            console.error('Response error:', error.response.status, error.response.data);
        } else if (error.request) {
            console.error('No response received - server might be down or unreachable');
        }
        return Promise.reject(error);
    }
);

export default api;
