import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiProxyTarget = env.VITE_API_PROXY_TARGET ?? 'http://localhost:3000'

  return {
    plugins: [react()],
    resolve: {
      alias: {
        app: fileURLToPath(new URL('./src/app', import.meta.url)),
        entities: fileURLToPath(new URL('./src/entities', import.meta.url)),
        pages: fileURLToPath(new URL('./src/pages', import.meta.url)),
        shared: fileURLToPath(new URL('./src/shared', import.meta.url)),
        widgets: fileURLToPath(new URL('./src/widgets', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true,
        },
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
      css: true,
    },
  }
})
