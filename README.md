# amitrai.fyi

Personal portfolio of AmitKumar Rai, built with [Astro](https://astro.build) and deployed on Cloudflare Workers.

Live: **https://amitrai.fyi**

## Editing content

Everything on the page (intro, projects, experience, education, links) lives in [`src/data/site.ts`](src/data/site.ts).

- Project images go in `src/assets/projects/`, company logos in `src/assets/logos/`. A project's `image` is its card cover; `gallery` adds more images to its detail view.
- The page itself is [`src/pages/index.astro`](src/pages/index.astro); shared styles are in [`src/styles/global.css`](src/styles/global.css).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at `localhost:4321` |
| `npm run build` | Build the static site into `dist/` |
| `npm run deploy` | Build and publish to Cloudflare (amitrai.fyi) |

## Blog (blogs.amitrai.fyi)

The blog is a separate [Hugo](https://gohugo.io) site in [`blog/`](blog), styled to match the portfolio and deployed as its own Cloudflare Worker. `amitrai.fyi/blog/*` and `/rss.xml` redirect to it (see [`public/_redirects`](public/_redirects)).

Needs Hugo (`brew install hugo`).

| Command | What it does |
| --- | --- |
| `npm run blog:new posts/my-post.md` | Start a post (a draft) in `blog/content/posts/` |
| `npm run blog:dev` | Local preview at `localhost:1313`, drafts included |
| `npm run blog:build` | Build into `blog/public/` (drafts left out) |
| `npm run blog:deploy` | Build and publish to Cloudflare (blogs.amitrai.fyi) |

A post's file name is its URL (`posts/hello.md` → `/hello/`). Set `draft: false` to publish it. Settings like the intro and links are in [`blog/hugo.toml`](blog/hugo.toml).

## Deploys (GitHub Actions)

Pushing to the `astro` branch deploys automatically:

- [`deploy-site.yml`](.github/workflows/deploy-site.yml) builds and deploys amitrai.fyi when anything outside `blog/` changes.
- [`deploy-blog.yml`](.github/workflows/deploy-blog.yml) builds and deploys blogs.amitrai.fyi when `blog/` changes.

Both can also be run by hand from the Actions tab. They need two repository secrets: `CLOUDFLARE_API_TOKEN` (a token with the "Edit Cloudflare Workers" template) and `CLOUDFLARE_ACCOUNT_ID`.

## GitHub profile README

[`scripts/github-readme.mjs`](scripts/github-readme.mjs) turns the same site data into the SVG-based profile README at [github.com/aforamitdev](https://github.com/aforamitdev):

```sh
node scripts/github-readme.mjs path/to/aforamitdev-repo
```

Then commit and push from that repo.
