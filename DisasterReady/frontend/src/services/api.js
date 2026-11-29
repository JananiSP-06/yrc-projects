import axios from 'axios';

export const TOKEN_KEY = 'dr.token';

/** Shared Axios client for the Spring Boot backend. Adds the sign-in token when there is one. */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
});

export const getToken = () => {
  try { return window.localStorage.getItem(TOKEN_KEY); } catch { return null; }
};
export const setToken = (t) => {
  try { if (t) window.localStorage.setItem(TOKEN_KEY, t); else window.localStorage.removeItem(TOKEN_KEY); } catch { /* storage blocked */ }
};

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    const url = err.config?.url || '';
    // An expired or invalid token: sign the person out (but not for a wrong password on the login form itself).
    if (err.response?.status === 401 && getToken() && !url.includes('/auth/')) {
      setToken(null);
      window.dispatchEvent(new Event('dr:signed-out'));
    }
    return Promise.reject(err);
  }
);

/** True when the server could not be reached or had an internal problem. Pages then use their built-in content. */
export const isOffline = (err) => !err?.response || err.response.status >= 500;

export const errorMessage = (err) => {
  if (err?.response?.data?.message) return err.response.data.message;
  if (isOffline(err)) return 'We could not reach the DisasterReady server. Please check your connection and try again.';
  return 'Something went wrong. Please try again.';
};
export const fieldErrors = (err) => err?.response?.data?.fieldErrors || {};

export default api;
