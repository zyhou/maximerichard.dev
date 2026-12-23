import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
    loader: glob({ pattern: '*.mdx', base: './src/content/pages' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        tint: z.enum(['plum', 'blueberry', 'mint', 'peach', 'mustard']).default('plum'),
        order: z.number(),
        nav: z.boolean().default(false),
        profile: z.boolean().default(false),
    }),
});

export const collections = { pages };
