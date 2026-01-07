import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import eslint from 'vite-plugin-eslint';

export default defineConfig({
  optimizeDeps: {
    exclude: ['chunk-ONTZEI3A.js'],
    include: ['react-slick', 'slick-carousel'],
  },
  plugins: [
    react(),
    eslint({
      cache: false,
      emitError: true,
      emitWarning: true,
      failOnError: false,
      failOnWarning: false,
      fix: true,
      lintOnStart: true,
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    proxy: {
      '/api': {
        changeOrigin: true,
        secure: false,
        target: 'http://localhost:8075', // todo: change the port accordingly
      },
    },
    watch: {
      usePolling: true,
    },
  },
});
