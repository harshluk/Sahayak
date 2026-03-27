import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Use VITE_DEPLOY_TARGET=ghpages for GitHub Pages builds
const isGHPages = process.env.VITE_DEPLOY_TARGET === 'ghpages'

export default defineConfig({
  plugins: [react()],
  base: isGHPages ? '/Sahayak/' : '/',
  build: {
    outDir: isGHPages ? '../docs' : 'dist',
    emptyOutDir: true,
  },
})

