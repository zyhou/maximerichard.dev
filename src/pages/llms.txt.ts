import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, projects } from '../site';

const order = ['apropos', 'setup', 'infos', 'liens'];

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const pages = (await getCollection('pages')).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

    const lines = [
        `# ${site.author}`,
        '',
        `> ${site.summary}`,
        '',
        'Site personnel en français, en HTML statique.',
        '',
        '## Pages',
        '',
        `- [Accueil](${url('/')}): ${site.description}`,
        ...pages.map((page) => `- [${page.data.title}](${url(`/${page.id}/`)}): ${page.data.description}`),
        `- [Contact](${url('/contact/')}): Adresse e-mail et réseaux pour me contacter.`,
        '',
        '## Communautés et projets',
        '',
        ...projects.map((project) => `- [${project.title}](${project.link}): ${project.description}`),
        '',
        '## Profils',
        '',
        `- [GitHub](${site.github})`,
        `- [npm](${site.npm})`,
        `- [Talks](${site.talks})`,
        `- [LinkedIn](${site.linkedin})`,
        `- [Twitter](${site.twitter})`,
        `- [Twitch](${site.twitch})`,
        '',
        '## Contact',
        '',
        `- ${site.email}`,
        '',
    ];

    return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
