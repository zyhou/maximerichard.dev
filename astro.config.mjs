import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://maximerichard.dev',
    prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
    fonts: [
        {
            provider: fontProviders.local(),
            name: 'Inter',
            cssVariable: '--font-inter',
            fallbacks: ['system-ui', 'sans-serif'],
            options: {
                variants: [
                    {
                        weight: '100 900',
                        style: 'normal',
                        display: 'swap',
                        src: ['./src/assets/fonts/Inter-roman.var-latin.woff2'],
                    },
                ],
            },
        },
    ],
    integrations: [react(), mdx(), sitemap()],
});
