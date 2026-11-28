# amitrai.fyi

Personal portfolio of AmitKumar Rai, built with [Astro](https://astro.build) and deployed on Cloudflare Workers.

Live: **https://amitrai.fyi**

## Editing content

Everything on the page (intro, projects, experience, education, links) lives in [`src/data/site.ts`](src/data/site.ts).

- Project images go in `public/projects/`, company logos in `public/logos/`.
- The page itself is [`src/pages/index.astro`](src/pages/index.astro); shared styles are in [`src/styles/global.css`](src/styles/global.css).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at `localhost:4321` |
| `npm run build` | Build the static site into `dist/` |
| `npm run deploy` | Build and publish to Cloudflare (amitrai.fyi) |

## GitHub profile README

[`scripts/github-readme.mjs`](scripts/github-readme.mjs) turns the same site data into the SVG-based profile README at [github.com/aforamitdev](https://github.com/aforamitdev):

```sh
node scripts/github-readme.mjs path/to/aforamitdev-repo
```

Then commit and push from that repo.
