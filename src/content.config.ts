import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const common = z.object({
  title: z.string().trim().min(1).max(110),
  description: z.string().max(240).optional(),
  pubDate: z.coerce.date(),
  draft: z.boolean().default(false),
  category: z.enum(['Architecture', 'Interiors', 'Travel', 'Culture']).default('Culture'),
  author: z.string().trim().max(100).optional(),
  tags: z.array(z.string()).default([]),
  pinned: z.boolean().default(false),
});

const stories = defineCollection({
  loader: glob({ base: './src/content/stories', pattern: '**/*.md' }),
  schema: ({ image }) => common.extend({
    featured: z.boolean().default(false),
    heroImage: image().optional(),
    heroImageAlt: z.string().trim().max(240).optional(),
    heroImageCaption: z.string().max(240).optional(),
  }).refine(data => !data.heroImage || data.heroImageAlt, {
    path: ['heroImageAlt'], message: 'Describe the cover image.',
  }),
});

const dispatches = defineCollection({
  loader: glob({ base: './src/content/dispatches', pattern: '**/*.md' }),
  schema: ({ image }) => common.extend({
    location: z.string().trim().max(80).optional(),
    heroImage: image().optional(),
    heroImageAlt: z.string().trim().max(240).optional(),
    heroImageCaption: z.string().max(240).optional(),
  }).refine(data => !data.heroImage || data.heroImageAlt, {
    path: ['heroImageAlt'], message: 'Describe the cover image.',
  }),
});

export const collections = { stories, dispatches };
