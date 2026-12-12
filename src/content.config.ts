// Articles: one Markdown file each in src/content/articles/. Facts and numbers in
// them must match profile/profile.toml (CLAUDE.md); the Publish Gate scans them.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Also published elsewhere first (Medium, LinkedIn): its URL becomes the canonical. */
    canonical: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
