import type { APIRoute } from 'astro';
import { site, social, projects } from '../site';
import { getOrderedPages, textHeaders, toPlainMarkdown } from '../lib/llms';

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const pages = await getOrderedPages();

    const sections = [
        [`# ${site.author}`, '', `> ${site.summary}`, '', site.description, '', `Site : ${url('/')}`].join('\n'),
        ...pages.map((page) =>
            [
                `# ${page.data.title}`,
                '',
                `Source : ${url(`/${page.id}/`)}`,
                '',
                toPlainMarkdown(page.body ?? '', origin),
            ].join('\n'),
        ),
        [
            '# Communautés et projets',
            '',
            ...projects.map((project) => `- [${project.title}](${project.link}) : ${project.description}`),
        ].join('\n'),
        [
            '# Contact',
            '',
            `Source : ${url('/contact/')}`,
            '',
            `- E-mail : ${site.email}`,
            ...Object.values(social).map(({ label, url }) => `- [${label}](${url})`),
        ].join('\n'),
    ];

    return new Response(`${sections.join('\n\n---\n\n')}\n`, { headers: textHeaders });
};
