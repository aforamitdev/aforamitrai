---
title: 'Building amitrai.fyi: Astro, Cloudflare Workers and an SVG GitHub README'
description: 'How this site is put together: one data file, a static Astro build, Cloudflare Workers for hosting, and a GitHub profile README drawn as SVG.'
pubDate: 2026-11-29
tags: ['astro', 'cloudflare', 'seo']
draft: true
---

I wanted a portfolio that is quick to load, easy to update and looks the same everywhere I show up online. This is how amitrai.fyi is built.

## One data file

Everything on the home page — the intro, projects, experience, education and links — comes from a single TypeScript file, `src/data/site.ts`. The page templates only decide how things look. Adding a project or changing a job title is a one-line edit, and the types catch typos before anything ships.

```ts
export const projects: Project[] = [
  {
    slug: 'katanapim',
    title: 'KatanaPIM',
    description: 'Moved a PIM with millions of product records to React…',
    year: '2023 – Now',
    image: '/projects/katanapim.png',
    link: 'https://katanapim.com',
  },
  // …
];
```

## A static Astro build

[Astro](https://astro.build) renders the whole site to plain HTML at build time. There is no client-side framework: the only JavaScript on the page is the theme toggle, the project detail view and analytics.

Images live in `src/assets`, so Astro can resize every screenshot and serve WebP with the right `srcset`. A visitor downloads roughly 40–70 KB per screenshot instead of the 500 KB PNG I started with.

## Project details in a `<dialog>`

Clicking a project opens a full-screen detail view. It is a native `<dialog>` opened with `showModal()`, which gives focus trapping and Esc-to-close for free. Each project also gets its own URL hash, so links like `amitrai.fyi/#katanapim` open straight to it, and the browser's Back button closes it.

## Hosting on Cloudflare Workers

The built `dist/` folder is served as static assets from a Cloudflare Worker. The whole config is a few lines:

```jsonc
{
  "name": "amitrai",
  "compatibility_date": "2026-11-27",
  "routes": [{ "pattern": "amitrai.fyi", "custom_domain": true }],
  "assets": { "directory": "./dist", "not_found_handling": "404-page" }
}
```

Deploying is `npm run deploy`, which builds the site and uploads it with Wrangler.

## SEO basics

- A clear `<title>` and description, plus Open Graph and X card tags with a 1200×630 share image.
- `Person` and `ProfilePage` structured data, so search engines can connect my name to the site.
- A generated sitemap, `robots.txt` and a `noindex` 404 page.
- An RSS feed for this blog at `/rss.xml`.

## A GitHub README that matches

GitHub profile READMEs can't load custom CSS, but they do render SVG images — including embedded fonts and CSS animations. A small script reads the same `site.ts` and draws each section of my [GitHub profile](https://github.com/aforamitdev) as an SVG card, so the README and the site never drift apart.

That's the whole stack: one data file, one build, one deploy command.
