// pnpm add-link <url> ["note"]            publish a link, then wait until it is online
// pnpm add-link --local <url> ["note"]    only write the file, without git
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';

const local = process.argv.includes('--local');
const [rawUrl = '', note = '', fallbackTitle = ''] = process.argv.slice(2).filter((arg) => arg !== '--local');

const root = `${import.meta.dirname}/..`;
// A clone kept for links only, so that unfinished work is never pushed to production.
const folder = local ? root : `${homedir()}/.reading-links`;
const git = (at: string, ...args: string[]) => execFileSync('git', ['-C', at, ...args], { encoding: 'utf8' }).trim();

const decode = (text: string) =>
    text
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
        .replace(/&quot;/g, '"')
        .replace(/&apos;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&');

function notify(message: string) {
    console.log(message);
    if (process.platform !== 'darwin') return;
    const script = 'on run argv\ndisplay notification (item 1 of argv) with title "Reading"\nend run';
    execFileSync('osascript', ['-e', script, message]);
}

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
        if (!existsSync(folder)) git(root, 'clone', git(root, 'remote', 'get-url', 'origin'), folder);
        for (const key of ['user.name', 'user.email']) git(folder, 'config', key, git(root, 'config', key));
        git(folder, 'pull', '--rebase');
        if (!existsSync(`${folder}/src/lib/reading.ts`)) throw new Error('The Reading page is not on master yet');
    }

    const date = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' });
    const file = `${folder}/src/content/reading/${date.slice(0, 4)}.yaml`;
    const links = existsSync(file) ? readFileSync(file, 'utf8') : 'links:\n';
    if (links.includes(JSON.stringify(url.href))) throw new Error('This URL is already in the list');

    const title = (await fetchTitle(url.href)) || fallbackTitle;
    if (!title) throw new Error('No title found: give it after the note');

    const entry = [
        `    - title: ${JSON.stringify(title)}`,
        `      url: ${JSON.stringify(url.href)}`,
        `      date: ${date}`,
        ...(note ? [`      note: ${JSON.stringify(note)}`] : []),
    ].join('\n');
    mkdirSync(`${folder}/src/content/reading`, { recursive: true });
    // The newest link goes first.
    writeFileSync(
        file,
        links.replace(/^links:.*$/m, () => `links:\n${entry}`),
    );
    if (local) return console.log(`Added "${title}"`);

    git(folder, 'add', 'src/content/reading');
    git(folder, 'commit', '-m', 'chore(reading): add a link');
    git(folder, 'push');
    console.log(`Pushed "${title}", waiting for the deployment...`);

    for (let attempt = 0; attempt < 60; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 10_000));
        const feed = await fetch('https://maximerichard.dev/reading/rss.xml')
            .then((response) => response.text())
            .catch(() => '');
        if (decode(feed).includes(url.href)) return notify(`Online: ${title}`);
    }
    notify(`Still not online, check Netlify: ${title}`);
}

main().catch((error: Error) => {
    notify(`Link not added: ${error.message}`);
    process.exitCode = 1;
});
