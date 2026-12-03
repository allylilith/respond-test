import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Deployed to GitHub Pages at https://allylilith.github.io/respond-test/
export default defineConfig({
  base: '/respond-test/',
  plugins: [react()],
});
