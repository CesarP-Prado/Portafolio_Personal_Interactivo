import { defineConfig } from 'vite';

export default defineConfig({
  base: '/Portafolio_Personal_Interactivo/',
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
