import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages en subruta: define VITE_BASE_PATH=/nombre-del-repo/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/',
})
