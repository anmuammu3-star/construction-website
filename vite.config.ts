import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  assetsInclude: ['**/*.glb', '**/*.gltf'],
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) {
            return undefined;
          }
          if (id.includes('/three/')) {
            return 'three-core';
          }
          if (id.includes('@react-three')) {
            return 'r3f-vendor';
          }
          if (id.includes('/gsap/') || id.includes('/lenis/')) {
            return 'motion-vendor';
          }
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('react-router')) {
            return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
