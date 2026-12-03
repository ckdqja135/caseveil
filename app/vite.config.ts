import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the site under /caseveil/; local runs stay at /.
  base: process.env.BASE_PATH ?? '/',
  // Scenario text and images are read straight from ../docs and ../assets.
  server: { fs: { allow: ['..'] } },
})
