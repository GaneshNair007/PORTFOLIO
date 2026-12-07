import fs from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function syncFigmaSiteDist() {
  return {
    name: 'sync-figma-site-dist',
    closeBundle() {
      if (fs.existsSync('figma-site')) {
        fs.rmSync('dist', { recursive: true, force: true });
        fs.cpSync('figma-site', 'dist', { recursive: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), syncFigmaSiteDist()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three')
          ) {
            return 'three-vendor';
          }
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/framer-motion') ||
            id.includes('node_modules/lenis')
          ) {
            return 'motion-vendor';
          }
        },
      },
    },
  },
});
