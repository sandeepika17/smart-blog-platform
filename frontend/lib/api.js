import axios from 'axios';
import Cookies from 'js-cookie';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

API.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// Blogs
export const getBlogs = () => API.get('/blogs');              // protected
export const getPublicBlogs = () => API.get('/blogs'); // public ✅
export const getPublicBlog = (id) => API.get(`/blogs/public/${id}`);
export const getMyBlogs = () => API.get('/blogs/my');
export const createBlog = (data) => API.post('/blogs', data);
export const updateBlog = (id, data) => API.put(`/blogs/${id}`, data);
export const deleteBlog = (id) => API.delete(`/blogs/${id}`);

// AI
export const generateContent = (data) => API.post('/ai/generate', data);
export const summarizeContent = (data) => API.post('/ai/summarize', data);
export const suggestTags = (data) => API.post('/ai/suggest-tags', data);