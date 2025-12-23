import axios from "axios";

const API = axios.create({
  // Add a fallback URL in case the .env isn't loading correctly
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  // Use a consistent key. If you are an Admin, you should probably
  // be using 'adminToken' specifically.
  const token =
    localStorage.getItem("adminToken") || localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    // If the server returns 401, it means the token is invalid or expired
    if (error.response?.status === 401) {
      console.warn("Unauthorized! Clearing token and redirecting...");
      localStorage.removeItem("adminToken");
      localStorage.removeItem("token");
      // Only redirect if we aren't already on the signin page
      if (!window.location.pathname.includes("/signin")) {
        window.location.href = "/signin";
      }
    }
    return Promise.reject(error);
  }
);

export default API;
