import type { APIRoute } from 'astro';
import { site } from '../../site';
import { getReadingYears } from '../../lib/reading';

const escape = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const years = await getReadingYears();
    const links = years.flatMap(({ year, links }, index) =>
        links.map((link) => ({ ...link, page: index ? `/reading/${year}/` : '/reading/' })),
    );

    /** The GUID stays the same when a year moves from `/reading/` to its own page. */
    const items = links.slice(0, 50).map((link) => {
        const entry = url(`${link.page}#${link.id}`);
        const note = link.note ? `<p>${escape(link.note)}</p>` : '';
        const description = `${note}<p>${escape(link.source)} · <a href="${entry}">On my reading list</a></p>`;
        return `<item>
<title>${escape(link.title)}</title>
<link>${escape(link.url)}</link>
<guid isPermaLink="false">${link.id}</guid>
<pubDate>${new Date(link.date).toUTCString()}</pubDate>
<description>${escape(description)}</description>
</item>`;
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${escape(site.author)}: Reading</title>
<link>${url('/reading/')}</link>
<atom:link href="${url('/reading/rss.xml')}" rel="self" type="application/rss+xml"/>
<description>One link a day: something I read or liked.</description>
<language>en-us</language>
${items.join('\n')}
</channel>
</rss>
`;

    return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
