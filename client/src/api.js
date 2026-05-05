import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // This will be proxied to http://localhost:5000 in development
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token if it exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  // We use our pre-configured api instance (which proxies to localhost:5000)
  const res = await api.post("/upload", formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  return res.data;
};

export default api;
