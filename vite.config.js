import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: './',
  server: { host: '0.0.0.0', port: 5177 },
  build: { outDir: 'dist', emptyOutDir: true },
});
