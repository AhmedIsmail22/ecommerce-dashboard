import axios from "axios";

/**
 * Central HTTP client for the whole app.
 * Every feature's hooks (useBookings, useLogin, ...) should call through
 * this instance instead of creating their own axios/fetch calls.
 *
 * Set VITE_API_BASE_URL in your .env file (see .env.example).
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.DEV
    ? "/v1/api/admin"
    : `${import.meta.env.VITE_API_BASE_URL}/v1/api/admin`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the auth token and fresh Accept-Language on every outgoing request.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers["Accept-Language"] = localStorage.getItem("language") || "ar";
  return config;
});

// Centralized error handling: normalize the error message shape
// so every feature hook can rely on `error.message`.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("accessToken");
      // Let the app react (e.g. redirect to /login) via a custom event
      window.dispatchEvent(new CustomEvent("auth:unauthorized"));
    }
    const message =
      error.response?.data?.message ?? error.message ?? "Unexpected error";
    return Promise.reject(new Error(message));
  }
);
