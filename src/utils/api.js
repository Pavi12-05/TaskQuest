import axios from 'axios';

// TaskQuest API client configuration
const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.taskquest.realm/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for adding Auth token
api.interceptors.request.use(
    (config) => {
        const user = localStorage.getItem('taskquest_user');
        if (user) {
            const { token } = JSON.parse(user);
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor for handling global errors (like 401 Unauthorized)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // Clear local storage and redirect to login if unauthorized
            localStorage.removeItem('taskquest_user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export default api;
