import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  // Use relative asset URLs so the app also works at GitHub Pages project paths.
  base: './',
  plugins: [react()],
});

