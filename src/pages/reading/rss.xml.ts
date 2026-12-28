import rss from '@astrojs/rss';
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

    return rss({
        title: `${site.author}: Reading`,
        description: 'One link a day: something I read or liked.',
        site: url('/reading/'),
        // Articles live on other sites: their URL must stay as it is.
        trailingSlash: false,
        xmlns: { atom: 'http://www.w3.org/2005/Atom' },
        customData: `<language>en-us</language><atom:link href="${url('/reading/rss.xml')}" rel="self" type="application/rss+xml"/>`,
        items: links.slice(0, 50).map((link) => {
            const note = link.note ? `<p>${escape(link.note)}</p>` : '';
            const back = url(`${link.page}#${link.id}`);
            return {
                title: link.title,
                link: link.url,
                pubDate: new Date(link.date),
                // HTML, so the note is escaped here; the library escapes it again for XML.
                description: `${note}<p>${escape(link.source)} · <a href="${back}">On my reading list</a></p>`,
            };
        }),
    });
};
