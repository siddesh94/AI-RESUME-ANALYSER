// src/api/axios.ts

import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    debugger;
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    debugger;
    if (error.response?.status === 401) {
      localStorage.removeItem("token");

      window.location.href = "/login";
    }
    debugger;

    return Promise.reject(error);
  }
);

export default axiosInstance;