
import axios from "axios";

const adminAPI = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Automatically attach Admin Token
adminAPI.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default adminAPI;
