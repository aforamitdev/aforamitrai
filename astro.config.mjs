// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://amitrai.fyi',
  // Cloudflare serves pages at /path/, so match it and links never redirect.
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // Code blocks in blog posts: both themes are emitted, CSS picks one
    // based on the site's light/dark mode (see src/styles/prose.css).
    shikiConfig: {
      themes: { light: 'github-light', dark: 'vitesse-dark' },
      defaultColor: false,
      wrap: false,
    },
  },
});
