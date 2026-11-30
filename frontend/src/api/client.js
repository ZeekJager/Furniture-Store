import axios from 'axios';

// Dev: requests go to /api and Vite proxies them to Spring Boot (see vite.config.js).
// Prod: set VITE_API_URL to the deployed API, e.g. https://deluxe-api.onrender.com/api
export const customFetch = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true, // sends the HttpOnly JWT cookie set by /auth/signin
});
