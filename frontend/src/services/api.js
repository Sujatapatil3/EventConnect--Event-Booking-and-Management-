import axios from "axios";

// Connect React frontend to Spring Boot backend
const API = axios.create({
  baseURL: "http://localhost:8080/api"
});

// Automatically attach JWT token to protected API requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;