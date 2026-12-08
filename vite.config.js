import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served from https://degachichu-balaji.github.io/Kotibalaji-portfolio/
  base: '/Kotibalaji-portfolio/',
})
