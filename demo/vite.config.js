import { defineConfig } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root,
  server: {
    port: 5174,
    open: true,
  },
  resolve: {
    alias: {
      'aura-wall-card': path.resolve(root, '../src/index.js'),
    },
  },
});
