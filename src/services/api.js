import axios from "axios";

const configuredBaseURL = import.meta.env.VITE_API_BASE_URL?.trim();
const baseURL = configuredBaseURL || (import.meta.env.DEV ? "/api/auth" : "http://localhost:2025/api/auth");

const API = axios.create({
  baseURL,
  timeout: 15000,
});

function isAuthEndpoint(url = "") {
  const normalized = String(url).toLowerCase();
  return normalized.includes("/login") || normalized.includes("/register");
}

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  // Do not attach bearer tokens when trying to login/register.
  if (token && !isAuthEndpoint(req?.url)) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.code === "ERR_NETWORK") {
      const networkError = new Error(
        "Cannot reach backend API. Start backend on http://localhost:2025 or set VITE_API_BASE_URL in .env."
      );
      networkError.originalError = error;
      return Promise.reject(networkError);
    }

    return Promise.reject(error);
  }
);

export default API;