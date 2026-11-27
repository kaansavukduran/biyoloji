import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) return 'vendor';
          if (id.includes('/data/episodes/ayt12_')) return 'episodes-ayt12';
          if (id.includes('/data/episodes/ayt11_')) return 'episodes-ayt11';
          if (id.includes('/data/episodes/ep')) return 'episodes-tyt';
        },
      },
    },
  },
});
