import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import base44 from '@base44/vite-plugin';

// https://vite.dev/config/
export default defineConfig({
  plugins: [base44(), react()],
  // Bind to 0.0.0.0 and allow any preview host so the dev server is reachable
  // in preview environments (e.g. *.e2b.app). Disable this in production.
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
  },
});
