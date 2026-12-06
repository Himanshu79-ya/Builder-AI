import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { DevTools } from '@vitejs/devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    DevTools(),
    react(),
    tailwindcss(),
  ],
})
