import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  // GitHub Pages serves this project from /decor/.
  base: '/decor/',
  // adding the servers
  server: {
    allowedHosts: ['climate-anime-pulse.ngrok-free.dev'],
  },
})
