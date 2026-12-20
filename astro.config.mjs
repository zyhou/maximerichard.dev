import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://maximerichard.dev',
    prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
    integrations: [react(), mdx(), sitemap()],
});
