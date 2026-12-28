import type { APIRoute } from 'astro';
import { site, social } from '../site';
import { textHeaders, toPlainMarkdown } from '../lib/llms';
import { getMusicYears } from '../lib/music';
import { getOrderedPages } from '../lib/pages';
import { getOrderedProjects } from '../lib/projects';
import { getReadingYears } from '../lib/reading';
import { getRunning } from '../lib/running';

export const GET: APIRoute = async ({ site: origin }) => {
    const url = (path: string) => new URL(path, origin).href;
    const pages = await getOrderedPages();
    const projects = await getOrderedProjects();
    const { races, shoes, start, personalBests } = await getRunning();
    const musicYears = await getMusicYears();
    const readingYears = await getReadingYears();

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
            '# Running',
            '',
            `Source: ${url('/running/')}`,
            '',
            '## Personal bests (road)',
            '',
            ...personalBests.map(
                ({ label, race, pace }) => `- ${label}: ${race.time} (${pace} min/km), ${race.name}, ${race.date}`,
            ),
            '',
            '## Races',
            '',
            ...races.map((race) => {
                const climb = race.climb ? `, ${race.climb} m D+` : '';
                return `- ${race.date}: ${race.name}, ${race.surface}, ${race.km} km${climb}, ${race.time}`;
            }),
            '',
            ...(start ? [`Start of running: ${start.date}, ${start.name}, ${start.km} km`, ''] : []),
            '## Shoes',
            '',
            ...shoes.map((shoe) => `- ${shoe.name} (${shoe.surface}${shoe.retired ? ', retired' : ''})`),
        ].join('\n'),
        [
            '# Music',
            '',
            `Source: ${url('/music/')}`,
            ...musicYears.flatMap(({ id, data }) => [
                '',
                `## ${id}`,
                '',
                ...(data.playlist ? [`- [${id} playlist](${data.playlist})`] : []),
                ...data.albums.map((album) => `- [${album.title}](${album.url}), ${album.artist}`),
            ]),
        ].join('\n'),
        [
            '# Reading',
            '',
            `Source: ${url('/reading/')}`,
            '',
            ...readingYears
                .flatMap((year) => year.links)
                .map((link) => `- ${link.date}: [${link.title}](${link.url})${link.note ? `, ${link.note}` : ''}`),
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
