import axios from 'axios';
import { toast } from 'react-toastify';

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

// ---- Waking up the demo server ----
// The free API host sleeps when idle and takes up to a minute to start. If a request is slow,
// say so, and retry reads that fail while it starts (502/503/504 or no response at all).
export const WAKE_NOTICE_AFTER_MS = 3000;
export const WAKE_RETRY_DELAY_MS = 5000;
export const WAKE_MAX_RETRIES = 18; // about 90 seconds
const WAKE_TOAST_ID = 'waking-server';
const STARTING_STATUSES = [502, 503, 504];

// One entry per logical request. Retries copy the config, and the copy keeps its wakeId,
// so a request and its retries count once.
const tracked = new Map(); // wakeId -> { timer, slow }
let nextWakeId = 1;

// Show and hide only on changes. Several requests turn slow at the same moment, and repeated
// toast.info calls with one id before it has rendered create duplicates that dismiss can't all remove.
let noticeVisible = false;
const updateWakeNotice = () => {
  const anySlow = [...tracked.values()].some((entry) => entry.slow);
  if (anySlow && !noticeVisible) {
    noticeVisible = true;
    toast.info('Waking up the demo server. This can take up to a minute…', {
      toastId: WAKE_TOAST_ID,
      autoClose: false,
    });
  } else if (!anySlow && noticeVisible) {
    noticeVisible = false;
    toast.dismiss(WAKE_TOAST_ID);
  }
};

const markSlow = (wakeId) => {
  const entry = tracked.get(wakeId);
  if (!entry || entry.slow) return;
  clearTimeout(entry.timer);
  entry.slow = true;
  updateWakeNotice();
};

customFetch.interceptors.request.use((config) => {
  if (!config.wakeId) {
    const wakeId = nextWakeId++;
    config.wakeId = wakeId;
    tracked.set(wakeId, { slow: false, timer: setTimeout(() => markSlow(wakeId), WAKE_NOTICE_AFTER_MS) });
  }
  return config;
});

const settle = (config) => {
  const entry = config?.wakeId && tracked.get(config.wakeId);
  if (!entry) return;
  clearTimeout(entry.timer);
  tracked.delete(config.wakeId);
  if (entry.slow) updateWakeNotice();
};

const isServerStarting = (error) =>
  !error.response || STARTING_STATUSES.includes(error.response.status);

customFetch.interceptors.response.use(
  (response) => {
    settle(response.config);
    return response;
  },
  async (error) => {
    const { config } = error;
    const retries = config?.wakeRetries ?? 0;
    const isRead = SAFE_METHODS.includes((config?.method || 'get').toLowerCase());
    if (config?.wakeId && isRead && isServerStarting(error) && retries < WAKE_MAX_RETRIES) {
      markSlow(config.wakeId);
      await new Promise((resolve) => setTimeout(resolve, WAKE_RETRY_DELAY_MS));
      return customFetch({ ...config, wakeRetries: retries + 1 });
    }
    settle(config);
    throw error;
  }
);
