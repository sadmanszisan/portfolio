// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// Static pages are prerendered; only /api/inquiry runs on the edge.
// For Vercel, swap the adapter: `npx astro add vercel` and replace cloudflare().
export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  site: 'https://axion-opal.vercel.app',
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      TURSO_DATABASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      TURSO_AUTH_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
