import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/**
 * Default GitHub Pages repository base path derived from remote origin
 * (`https://github.com/Sumit-Sha-DEV/portfolio-v2.git`).
 * Override via `VITE_BASE_PATH` if deploying to a custom domain (`"/"`)
 * or a renamed repository.
 */
const DEFAULT_PAGES_BASE_PATH = '/portfolio-v2/'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base:
    process.env.VITE_BASE_PATH ??
    (command === 'build' ? DEFAULT_PAGES_BASE_PATH : '/'),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
}))
