// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Adres roboczy; domena jeszcze niekupiona, do podmiany przed startem (SPEC, sekcja 13 i 14).
const SITE_URL = 'https://itech-tomaszow.pl';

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
