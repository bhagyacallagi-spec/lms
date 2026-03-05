import axios from 'axios';
import type { ApiResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) =>
    api.post<ApiResponse<any>>('/auth/login', { email, password }),
  register: (name: string, email: string, password: string) =>
    api.post<ApiResponse<any>>('/auth/register', { name, email, password }),
  logout: () => api.post('/auth/logout'),
  getMe: () => api.get<ApiResponse<any>>('/auth/me'),
};

// Course APIs
export const courseAPI = {
  getCourses: () => api.get<ApiResponse<any[]>>('/courses'),
  getCourseById: (id: string) => api.get<ApiResponse<any>>(`/courses/${id}`),
  enrollInCourse: (id: string) => api.post(`/courses/${id}/enroll`),
};

// Subject APIs
export const subjectAPI = {
  getSubjectById: (id: string) => api.get<ApiResponse<any>>(`/subjects/${id}`),
  getSubjectProgress: (id: string) => api.get<ApiResponse<any>>(`/subjects/${id}/progress`),
};

// Lesson APIs
export const lessonAPI = {
  getLessonById: (id: string) => api.get<ApiResponse<any>>(`/lessons/${id}`),
  getLessonNavigation: (id: string) => api.get<ApiResponse<any>>(`/lessons/${id}/navigation`),
  markLessonComplete: (id: string) => api.post(`/lessons/${id}/complete`),
};

// Progress APIs
export const progressAPI = {
  getCourseProgress: (courseId: string) => api.get<ApiResponse<any>>(`/progress/course/${courseId}`),
  getContinueLearning: () => api.get<ApiResponse<any[]>>('/progress/continue'),
};

export default api;
