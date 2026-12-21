import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' ensures built assets use relative paths, so the site works on
// Netlify, Cloudflare Pages, AND GitHub Pages subpaths without extra setup.
export default defineConfig({
  base: './',
  plugins: [react()],
});
