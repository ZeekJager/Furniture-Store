import axios from 'axios';

// Dev: requests go to /api and Vite proxies them to Spring Boot (see vite.config.js).
// Prod: set VITE_API_URL to the deployed API, e.g. https://deluxe-api.onrender.com/api
export const customFetch = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true, // sends the HttpOnly JWT cookie set by /auth/signin
});

// ---- CSRF ----
// The API rejects POST, PUT and DELETE requests unless the X-XSRF-TOKEN header matches its
// XSRF-TOKEN cookie. When the API is on another domain, this page can't read that cookie,
// so the token comes from GET /auth/csrf and is kept in memory.
const SAFE_METHODS = ['get', 'head', 'options'];
const NO_TOKEN_NEEDED = ['/auth/signin', '/auth/signup'];

let csrf = null; // { headerName, token }
let pending = null;

const loadCsrfToken = () => {
  pending ??= customFetch
    .get('/auth/csrf')
    .then(({ data }) => {
      csrf = data;
      return data;
    })
    .finally(() => {
      pending = null;
    });
  return pending;
};

const needsToken = (config) =>
  !SAFE_METHODS.includes((config.method || 'get').toLowerCase()) &&
  !NO_TOKEN_NEEDED.includes(config.url);

customFetch.interceptors.request.use(async (config) => {
  if (!needsToken(config)) return config;
  const { headerName, token } = csrf ?? (await loadCsrfToken());
  config.headers[headerName] = token;
  return config;
});

// A stale token (for example after the API restarted) gets one retry with a fresh token
customFetch.interceptors.response.use(undefined, async (error) => {
  const { config, response } = error;
  if (response?.status !== 403 || !config || config.csrfRetried || !needsToken(config)) {
    throw error;
  }
  csrf = null;
  await loadCsrfToken();
  return customFetch({ ...config, csrfRetried: true });
});
