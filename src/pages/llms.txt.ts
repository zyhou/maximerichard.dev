import type { APIRoute } from 'astro';
import { site, projects } from '../site';
import { getOrderedPages, textHeaders } from '../lib/llms';

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const pages = await getOrderedPages();

    const lines = [
        `# ${site.author}`,
        '',
        `> ${site.summary}`,
        '',
        'Site personnel en français, en HTML statique.',
        '',
        `- [Tout le contenu en un seul fichier](${url('/llms-full.txt')})`,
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

    return new Response(lines.join('\n'), { headers: textHeaders });
};
