import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const API_ORIGIN = process.env.VITE_API_ORIGIN || 'https://backend.wingrootechnologies.com'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': { target: API_ORIGIN, changeOrigin: true },
      '/media': { target: API_ORIGIN, changeOrigin: true },
    }
  }
})
