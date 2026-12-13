import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    // plain script tags so dist/index.html also opens straight from disk
    { name: 'classic-script', enforce: 'post', transformIndexHtml: (html) =>
        html.replace('type="module" crossorigin', 'defer').replace('rel="stylesheet" crossorigin', 'rel="stylesheet"') },
  ],
  build: {
    modulePreload: false,
    rollupOptions: { output: { format: 'es', entryFileNames: 'assets/app.js', assetFileNames: 'assets/[name][extname]' } },
  },
})
