import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Node 25 ships an experimental global localStorage that, without --localstorage-file, has no
// working methods and hides jsdom's. Swap in a small in-memory Storage when that happens.
if (typeof globalThis.localStorage?.clear !== 'function') {
  const store = new Map();
  const memoryStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
    key: (i) => [...store.keys()][i] ?? null,
    get length() {
      return store.size;
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: memoryStorage, configurable: true });
}

// Unmount rendered components and reset the saved cart between tests
afterEach(() => {
  cleanup();
  localStorage.clear();
});
