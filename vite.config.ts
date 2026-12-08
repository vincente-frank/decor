import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  // adding the base repo name 
  base: '/decor/',
  // adding the servers
  server: {
    allowedHosts: ['climate-anime-pulse.ngrok-free.dev'],
  },
})
