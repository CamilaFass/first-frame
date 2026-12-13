// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow
// (.github/workflows/deploy.yml). Hosting elsewhere (Netlify, a custom domain)?
// Put your real address in place of undefined, e.g. 'https://firstframe.photo'.
// The sitemap and canonical links are only generated once a site address is known.
export default defineConfig({
  site: process.env.SITE_URL ?? undefined,
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [react(), sitemap()],
});
