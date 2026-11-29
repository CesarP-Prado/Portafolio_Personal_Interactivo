import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  server: {
    port: 5174,
    open: false,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
