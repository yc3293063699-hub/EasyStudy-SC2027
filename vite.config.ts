import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Vite 构建配置：支持通过 VITE_BASE_PATH 适配 GitHub Pages 子路径（默认 '/' 兼容 Cloud Run / Capacitor）
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-db': ['dexie', 'dexie-react-hooks'],
          'vendor-katex': ['katex'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
});
