import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const local = process.argv.includes('--local');
const [rawUrl = '', fallbackTitle = ''] = process.argv.slice(2).filter((arg) => arg !== '--local');

const root = `${import.meta.dirname}/..`;
const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();

const decode = (text: string) =>
    text
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&');

async function fetchTitle(url: string) {
    const html = await fetch(url)
        .then((response) => (response.ok ? response.text() : ''))
        .catch(() => '');
    const title = html.match(/property="og:title" content="([^"]*)"/i)?.[1] ?? html.match(/<title[^>]*>([^<]*)/i)?.[1];
    return decode(title ?? '')
        .replace(/\s+/g, ' ')
        .trim();
}

async function main() {
    const url = new URL(rawUrl);
    if (!/^https?:$/.test(url.protocol)) throw new Error('The URL must start with http or https');
    for (const key of Array.from(url.searchParams.keys())) if (key.startsWith('utm_')) url.searchParams.delete(key);

    if (!local) {
        if (git('branch', '--show-current') !== 'master') throw new Error('Switch to the master branch first');
        git('pull', '--rebase', '--autostash');
    }

    const date = Temporal.Now.plainDateISO('Europe/Paris').toString();
    const file = `${root}/src/content/reading/${date.slice(0, 4)}.yaml`;
    const links = existsSync(file) ? readFileSync(file, 'utf8') : 'links:\n';
    if (links.includes(JSON.stringify(url.href))) throw new Error('This URL is already in the list');

    const title = (await fetchTitle(url.href)) || fallbackTitle;
    if (!title) throw new Error('No title found: give it after the URL');

    const entry = [
        `    - title: ${JSON.stringify(title)}`,
        `      url: ${JSON.stringify(url.href)}`,
        `      date: ${date}`,
    ].join('\n');
    mkdirSync(`${root}/src/content/reading`, { recursive: true });
    writeFileSync(
        file,
        links.replace(/^links:.*$/m, () => `links:\n${entry}`),
    );
    if (local) return console.log(`Added "${title}"`);

    git('add', file);
    git('commit', '-m', 'chore(reading): add a link', '--', file);
    git('push');
    console.log(`Pushed "${title}"`);
}

main().catch((error: Error) => {
    console.log(`Link not added: ${error.message}`);
    process.exitCode = 1;
});
