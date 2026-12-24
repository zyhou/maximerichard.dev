import type { APIRoute } from 'astro';
import { projects } from '../projects';
import { site, social } from '../site';
import { textHeaders, toPlainMarkdown } from '../lib/llms';
import { getOrderedPages } from '../lib/pages';

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const pages = await getOrderedPages();

    const sections = [
        [`# ${site.author}`, '', `> ${site.summary}`, '', site.description, '', `Site: ${url('/')}`].join('\n'),
        ...pages.map((page) =>
            [
                `# ${page.data.title}`,
                '',
                `Source: ${url(`/${page.id}/`)}`,
                '',
                toPlainMarkdown(page.body ?? '', origin),
            ].join('\n'),
        ),
        [
            '# Communities and projects',
            '',
            ...projects.map((project) => `- [${project.title}](${project.link}): ${project.description}`),
        ].join('\n'),
        [
            '# Contact',
            '',
            `Source: ${url('/contact/')}`,
            '',
            `- Email: ${site.email}`,
            ...Object.values(social).map(({ label, url }) => `- [${label}](${url})`),
        ].join('\n'),
    ];

    return new Response(`${sections.join('\n\n---\n\n')}\n`, { headers: textHeaders });
};
