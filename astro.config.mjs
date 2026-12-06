// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Domena klienta, podpięta 3.12.2026 (strefa na koncie Cloudflare Connectiva).
const SITE_URL = 'https://elektryktomaszowmaz.pl';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
