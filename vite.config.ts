import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  base: '/GWS-Admin-Tool/',
  plugins: [react()],
});
