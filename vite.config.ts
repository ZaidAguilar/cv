/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH es la carpeta donde vive el sitio. En GitHub Pages de un repo se publica en
// /<repo>/ (el workflow la toma de actions/configure-pages). En local queda en /.
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: { port: 5580 },
  preview: { port: 5581 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/pruebas-setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
  },
})
