import type { APIRoute } from 'astro';
import { site } from '../../site';
import { textHeaders } from '../../lib/llms';
import { getReadingYears } from '../../lib/reading';

export const GET: APIRoute = async ({ site: origin }) => {
    const years = await getReadingYears();
    const lines = [
        `# ${site.author}: Reading`,
        '',
        '> One link a day: something I read or liked.',
        '',
        `Source: ${new URL('/reading/', origin).href}`,
        ...years.flatMap(({ year, links }) => [
            '',
            `## ${year}`,
            '',
            ...links.map((link) => `- ${link.date}: [${link.title}](${link.url})`),
        ]),
        '',
    ];

    return new Response(lines.join('\n'), { headers: textHeaders });
};
