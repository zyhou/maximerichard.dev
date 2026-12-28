import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tint = z.enum(['plum', 'blueberry', 'mint', 'peach', 'mustard']);

const pages = defineCollection({
    loader: glob({ pattern: '*.mdx', base: './src/content/pages' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        tint: tint.default('plum'),
        order: z.number(),
        nav: z.boolean().default(false),
        profile: z.boolean().default(false),
    }),
});

const projects = defineCollection({
    loader: file('./src/content/projects/projects.yaml'),
    schema: ({ image }) =>
        z.object({
            order: z.number(),
            title: z.string(),
            description: z.string(),
            link: z.url(),
            linkText: z.string(),
            image: image(),
            tint,
            tilt: z.string().regex(/^-?\d+(\.\d+)?deg$/, 'Expected 1deg or -1.2deg'),
        }),
});

const music = defineCollection({
    loader: file('./src/content/music/music.yaml'),
    schema: ({ image }) =>
        z.object({
            playlist: z.url().optional(),
            albums: z
                .array(z.object({ title: z.string(), artist: z.string(), url: z.url(), cover: image().optional() }))
                .default([]),
        }),
});

const surface = z.enum(['road', 'trail']);

/** YAML turns a full date into a Date object: pages work with the `YYYY-MM-DD` text. */
const day = z.union([z.date().transform((date) => date.toISOString().slice(0, 10)), z.iso.date()]);

const running = defineCollection({
    loader: file('./src/content/running/running.yaml'),
    schema: z.object({
        start: z.object({ name: z.string(), date: day, km: z.number() }).optional(),
        races: z
            .array(
                z.object({
                    name: z.string(),
                    date: day,
                    surface,
                    km: z.number(),
                    climb: z.number().optional(),
                    time: z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/, 'Expected 18:26 or 1:12:00'),
                    place: z.tuple([z.number(), z.number()]).optional(),
                }),
            )
            .default([]),
        shoes: z
            .array(
                z.object({
                    name: z.string(),
                    surface,
                    bought: z.union([z.int(), z.string().regex(/^\d{4}-\d{2}$/)]).transform(String),
                    km: z.number().optional(),
                    retired: z.boolean().default(false),
                }),
            )
            .default([]),
    }),
});

const reading = defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/reading' }),
    schema: z.object({
        links: z
            .array(
                z.object({
                    title: z.string(),
                    url: z.url({ protocol: /^https?$/ }),
                    date: day,
                    note: z.string().optional(),
                }),
            )
            .default([]),
    }),
});

export const collections = { pages, projects, music, running, reading };
