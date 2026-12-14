import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['.devtunnels.ms'],
    proxy: { '/api': 'http://localhost:3003' },
  },
})