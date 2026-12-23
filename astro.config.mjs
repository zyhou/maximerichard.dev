import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';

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
    security: {
        csp: {
            directives: ["default-src 'self'", "img-src 'self' data:", "object-src 'none'", "base-uri 'self'"],
            styleDirective: {
                resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
            },
        },
    },
    build: { inlineStylesheets: 'always' },
    integrations: [mdx()],
});
