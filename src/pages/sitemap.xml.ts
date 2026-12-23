import type { APIRoute } from 'astro';
import { lastModified } from '../lib/lastModified';
import { getOrderedPages } from '../lib/pages';

/**
 * Written by hand because `@astrojs/sitemap` cannot name its file `sitemap.xml`,
 * the address search engines already know from the previous site.
 */
export const GET: APIRoute = async ({ site: origin }) => {
    const staticPaths = Object.keys(import.meta.glob('./*.astro'))
        .map((file) => file.slice(2, -'.astro'.length))
        .filter((name) => name !== '404' && !name.startsWith('['))
        .map((name) => ({ path: name === 'index' ? '/' : `/${name}/`, modified: undefined }));
    const contentPaths = (await getOrderedPages()).map((page) => ({
        path: `/${page.id}/`,
        modified: page.filePath ? lastModified(page.filePath) : undefined,
    }));

    const urls = [...staticPaths, ...contentPaths].map(({ path, modified }) => {
        const lastmod = modified ? `<lastmod>${modified.toISOString()}</lastmod>` : '';
        return `<url><loc>${new URL(path, origin).href}</loc>${lastmod}</url>`;
    });

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
        { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
    );
};
