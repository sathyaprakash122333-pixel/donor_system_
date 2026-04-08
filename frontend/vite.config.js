import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/add-donor': 'http://127.0.0.1:8000',
      '/search-donor': 'http://127.0.0.1:8000',
      '/add-request': 'http://127.0.0.1:8000',
      '/all-donors': 'http://127.0.0.1:8000',
    },
  },
})
