import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toast } from 'react-toastify';
import { customFetch, WAKE_MAX_RETRIES, WAKE_NOTICE_AFTER_MS, WAKE_RETRY_DELAY_MS } from './client';

vi.mock('react-toastify', () => ({ toast: { info: vi.fn(), dismiss: vi.fn() } }));

// Stand-in for the network: each call takes the next scripted reply
let replies;
const reply = (status, delay = 0) => ({ status, delay });
const adapter = (config) =>
  new Promise((resolve, reject) => {
    const { status, delay } = replies.shift();
    setTimeout(() => {
      if (status === 'network') {
        reject(Object.assign(new Error('Network Error'), { config, isAxiosError: true }));
      } else if (status >= 400) {
        const response = { status, data: {}, headers: {}, config };
        reject(Object.assign(new Error('Request failed'), { config, response, isAxiosError: true }));
      } else {
        resolve({ status, data: { ok: true }, headers: {}, config });
      }
    }, delay);
  });

const noticeShown = () => toast.info.mock.calls.length > 0;

describe('waking up the demo server', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    customFetch.defaults.adapter = adapter;
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows nothing for a fast request', async () => {
    replies = [reply(200, 100)];
    const request = customFetch.get('/public/products');
    await vi.advanceTimersByTimeAsync(200);
    await expect(request).resolves.toMatchObject({ status: 200 });
    await vi.advanceTimersByTimeAsync(WAKE_NOTICE_AFTER_MS);
    expect(noticeShown()).toBe(false);
  });

  it('shows the notice when a request is slow and hides it when the request finishes', async () => {
    replies = [reply(200, 10000)];
    const request = customFetch.get('/public/products');

    await vi.advanceTimersByTimeAsync(WAKE_NOTICE_AFTER_MS + 10);
    expect(noticeShown()).toBe(true);
    expect(toast.dismiss).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(10000);
    await expect(request).resolves.toMatchObject({ status: 200 });
    expect(toast.dismiss).toHaveBeenCalled();
  });

  it('hides the notice once several slow requests have all finished', async () => {
    replies = [reply(200, 6000), reply(200, 7000), reply(200, 8000)];
    const requests = ['/a', '/b', '/c'].map((url) => customFetch.get(url));

    await vi.advanceTimersByTimeAsync(WAKE_NOTICE_AFTER_MS + 10);
    expect(noticeShown()).toBe(true);

    await vi.advanceTimersByTimeAsync(8000);
    await Promise.all(requests);
    // Shown once (repeated calls before it renders create duplicate toasts), hidden at the end
    expect(toast.info).toHaveBeenCalledTimes(1);
    const lastShow = Math.max(...toast.info.mock.invocationCallOrder);
    const lastHide = Math.max(...toast.dismiss.mock.invocationCallOrder);
    expect(lastHide).toBeGreaterThan(lastShow);
  });

  it('retries a read that fails while the server starts, then succeeds', async () => {
    replies = [reply(503), reply('network'), reply(200)];
    const request = customFetch.get('/public/products');

    await vi.advanceTimersByTimeAsync(2 * WAKE_RETRY_DELAY_MS + 100);
    await expect(request).resolves.toMatchObject({ status: 200 });
    expect(replies).toHaveLength(0);
    expect(noticeShown()).toBe(true);
    expect(toast.dismiss).toHaveBeenCalled();
  });

  it('does not retry requests that change data', async () => {
    // A POST first needs a CSRF token; give it one, then fail the POST
    replies = [reply(200), reply(503)];
    const request = customFetch.post('/addresses', {});
    const outcome = request.catch((error) => error.response.status);

    await vi.advanceTimersByTimeAsync(WAKE_RETRY_DELAY_MS * 2);
    expect(await outcome).toBe(503);
    expect(replies).toHaveLength(0);
  });

  it('does not retry ordinary errors such as 404', async () => {
    replies = [reply(404)];
    const outcome = customFetch.get('/public/products/999').catch((error) => error.response.status);
    await vi.advanceTimersByTimeAsync(10);
    expect(await outcome).toBe(404);
    expect(noticeShown()).toBe(false);
  });

  it('gives up after about 90 seconds and hides the notice', async () => {
    replies = Array.from({ length: WAKE_MAX_RETRIES + 1 }, () => reply(502));
    const outcome = customFetch.get('/public/products').catch((error) => error.response.status);

    await vi.advanceTimersByTimeAsync((WAKE_MAX_RETRIES + 1) * WAKE_RETRY_DELAY_MS);
    expect(await outcome).toBe(502);
    expect(replies).toHaveLength(0);
    expect(toast.dismiss).toHaveBeenCalled();
  });
});
