import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  // Base path configuration:
  // - For Vercel: defaults to '/' (no env var needed)
  // - For GitHub Pages: set via VITE_BASE_PATH env var
  //   - For repo 'username/repo-name', use: VITE_BASE_PATH=/repo-name/
  //   - For 'username.github.io', use: VITE_BASE_PATH=/
  base: process.env.VITE_BASE_PATH || '/',
});
