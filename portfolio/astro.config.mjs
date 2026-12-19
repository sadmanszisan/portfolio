import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL in your host's environment settings (e.g. https://yourdomain.com)
// so canonical and Open Graph URLs resolve to absolute addresses.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
