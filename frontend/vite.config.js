import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Proxied requests are same-origin from the browser's point of view, so drop the
// Origin header; otherwise Spring's CORS check rejects the dev server's port.
const dropOrigin = (proxy) => {
  proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'))
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  // Where the Spring Boot API runs locally. Change it in .env.local if 8080 is taken.
  const backendUrl = env.BACKEND_URL || 'http://localhost:8080'

  return {
    plugins: [react()],
    server: {
      // 5173 falls inside a Windows/Hyper-V reserved port range on some machines
      port: 4321,
      // Same-origin in dev: the browser calls /api and Vite forwards it, so the
      // HttpOnly auth cookie works without any CORS setup.
      proxy: {
        '/api': { target: backendUrl, configure: dropOrigin },
        '/images': backendUrl,
      },
    },
    // Vitest: unit tests run in a simulated browser (jsdom)
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.js',
    },
  }
})
