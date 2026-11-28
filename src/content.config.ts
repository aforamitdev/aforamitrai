import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Blog posts: one Markdown (or MDX) file per post in src/content/blog/.
// The file name becomes the URL: src/content/blog/hello.md → /blog/hello
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Drafts show in `npm run dev` but are left out of the built site. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
