// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://amitrai.fyi',
  // Cloudflare serves pages at /path/, so match it and links never redirect.
  trailingSlash: 'always',
  integrations: [sitemap()],
});
