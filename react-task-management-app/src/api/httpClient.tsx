import axios from "axios";
import { toast } from "react-toastify";

const httpClient = axios.create({
  baseURL: "https://localhost:44397/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every request (FIXED)
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // ✅ read fresh value

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Global error handling
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      toast.error("Session expired. Please login again.");
      localStorage.clear();
      window.location.href = "/login";
    }

    if (status === 403) {
      toast.warning("You do not have permission to perform this action.");
    }

    if (status >= 500) {
      toast.error("Server error. Please try again later.");
    }

    return Promise.reject(error);
  }
);

export default httpClient;
