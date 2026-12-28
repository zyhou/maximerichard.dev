import type { APIRoute } from 'astro';
import { site, social } from '../site';
import { textHeaders } from '../lib/llms';
import { getOrderedPages } from '../lib/pages';
import { getOrderedProjects } from '../lib/projects';

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const pages = await getOrderedPages();
    const projects = await getOrderedProjects();

    const lines = [
        `# ${site.author}`,
        '',
        `> ${site.summary}`,
        '',
        'Personal site in English, static HTML.',
        '',
        `- [All content in a single file](${url('/llms-full.txt')})`,
        '',
        '## Pages',
        '',
        `- [Home](${url('/')}): ${site.description}`,
        ...pages.map((page) => `- [${page.data.title}](${url(`/${page.id}/`)}): ${page.data.description}`),
        `- [Running](${url('/running/')}): Road and trail race results, personal bests and running shoes.`,
        `- [Music](${url('/music/')}): Albums and playlists, year by year.`,
        `- [Reading](${url('/reading/')}): One link a day, what I read or liked. RSS: ${url('/reading/rss.xml')}`,
        `- [All the reading links](${url('/reading/llms.txt')}): Every link since the start, by year.`,
        `- [Contact](${url('/contact/')}): Email address and social networks to get in touch.`,
        '',
        '## Communities and projects',
        '',
        ...projects.map((project) => `- [${project.title}](${project.link}): ${project.description}`),
        '',
        '## Profiles',
        '',
        `- [npm](${site.npm})`,
        `- [Talks](${site.talks})`,
        ...Object.values(social).map(({ label, url }) => `- [${label}](${url})`),
        '',
        '## Contact',
        '',
        `- ${site.email}`,
        '',
    ];

    return new Response(lines.join('\n'), { headers: textHeaders });
};
