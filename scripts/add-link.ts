/**
 * Adds a link to the reading list and publishes it. Fetches the title; the source comes from the URL at build time.
 *
 *     pnpm add-link <url> ["note"] ["title"]     commit, push, then notify once the link is online
 *     pnpm add-link --local <url> ["note"]       only write the YAML file of this folder
 *
 * Publishing goes through a clone kept for links only (`~/.reading-links`), so that nothing
 * unfinished in the working folder is pushed to production.
 */
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const clone = process.env.READING_CLONE ?? join(homedir(), '.reading-links');
const site = process.env.READING_SITE ?? 'https://maximerichard.dev';

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const decode = (text: string) =>
    text.replace(/&(#x?[\da-f]+|\w+);/gi, (match, code: string) => {
        if (code[0] !== '#') return entities[code] ?? match;
        const point = Number(code[1].toLowerCase() === 'x' ? `0${code.slice(1)}` : code.slice(1));
        return point <= 0x10ffff ? String.fromCodePoint(point) : match;
    });

const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();

async function fetchTitle(url: string) {
    const response = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; reading-list)', Accept: 'text/html' },
        signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) throw new Error(`The site answered ${response.status}`);
    const html = await response.text();
    const og = html.match(/<meta[^>]+property=["']og:title["'][^>]*>/i)?.[0].match(/content=(["'])([\s\S]*?)\1/i)?.[2];
    return decode(og || (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ''));
}

/** Shows a system notification. The texts are passed as data, never as part of a script. */
function notify(title: string, message: string) {
    try {
        if (process.platform === 'darwin') {
            const script = [
                'on run argv',
                'display notification (item 2 of argv) with title (item 1 of argv)',
                'end run',
            ];
            execFileSync('osascript', [...script.flatMap((line) => ['-e', line]), title, message]);
        } else if (process.platform === 'win32') {
            const script = `
                [Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType=WindowsRuntime] > $null
                $xml = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02)
                $text = $xml.GetElementsByTagName('text')
                $text.Item(0).AppendChild($xml.CreateTextNode($env:NOTIFY_TITLE)) > $null
                $text.Item(1).AppendChild($xml.CreateTextNode($env:NOTIFY_MESSAGE)) > $null
                $app = '{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}\\WindowsPowerShell\\v1.0\\powershell.exe'
                [Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier($app).Show([Windows.UI.Notifications.ToastNotification]::new($xml))`;
            execFileSync('powershell', ['-NoProfile', '-Command', script], {
                env: { ...process.env, NOTIFY_TITLE: title, NOTIFY_MESSAGE: message },
            });
        }
    } catch {
        // No notification is not a reason to fail: the message is also printed.
    }
    console.log(`${title}: ${message}`);
}

/** Writes the link in the YAML file of the current year, inside `folder`. */
async function add(folder: string, rawUrl: string, rawNote: string, rawTitle: string) {
    const url = new URL(rawUrl.trim());
    if (!/^https?:$/.test(url.protocol)) throw new Error('The URL must start with http:// or https://');
    for (const key of Array.from(url.searchParams.keys())) if (key.startsWith('utm_')) url.searchParams.delete(key);

    const directory = join(folder, 'src/content/reading');
    mkdirSync(directory, { recursive: true });
    const files = readdirSync(directory).filter((name) => name.endsWith('.yaml'));
    if (files.some((name) => readFileSync(join(directory, name), 'utf8').includes(`url: ${JSON.stringify(url.href)}`)))
        throw new Error('This URL is already in the list');

    // The fallback is the title of the browser tab, for sites that refuse scripts.
    const fallback = process.env.READING_FALLBACK_TITLE ?? '';
    const title = oneLine(rawTitle || (await fetchTitle(url.href).catch(() => '')) || fallback);
    if (!title) throw new Error('No title found: give one');

    const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date());
    const file = join(directory, `${date.slice(0, 4)}.yaml`);
    const current = existsSync(file) ? readFileSync(file, 'utf8') : 'links: []\n';
    const note = oneLine(rawNote);
    const item = [
        `    - title: ${JSON.stringify(title)}`,
        `      url: ${JSON.stringify(url.href)}`,
        `      date: ${date}`,
        ...(note ? [`      note: ${JSON.stringify(note)}`] : []),
    ].join('\n');

    const next = current.replace(/^links:( \[\])?[ \t]*$/m, () => `links:\n${item}`);
    if (next === current) throw new Error(`No "links:" line in ${file}`);
    writeFileSync(file, next);
    return { title, url: url.href };
}

const git = (folder: string, ...args: string[]) =>
    execFileSync('git', ['-C', folder, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

/** Brings the clone up to date, and pushes what an earlier run could not. */
function prepareClone() {
    if (!existsSync(clone)) {
        const remote = process.env.READING_REMOTE ?? git(root, 'remote', 'get-url', 'origin');
        execFileSync('git', ['clone', '--branch', 'master', remote, clone], { stdio: 'ignore' });
    }
    // The commits of the clone are signed with the identity of this project.
    for (const key of ['user.name', 'user.email']) git(clone, 'config', key, git(root, 'config', key));
    git(clone, 'pull', '--rebase');
    if (!existsSync(join(clone, 'src/lib/reading.ts')))
        throw new Error('The Reading page is not online yet: push it first, or use --local');
    if (git(clone, 'rev-list', '--count', '@{upstream}..HEAD') !== '0') git(clone, 'push');
}

/** Waits for the deployment: the link is online once the feed has it. */
async function waitUntilOnline(url: string, title: string) {
    const deadline = Date.now() + 10 * 60_000;
    while (Date.now() < deadline) {
        const feed = await fetch(`${site}/reading/rss.xml`, { signal: AbortSignal.timeout(15_000) })
            .then((response) => response.text())
            .catch(() => '');
        if (decode(feed).includes(url)) return notify('Reading: online', title);
        await new Promise((resolve) => setTimeout(resolve, 10_000));
    }
    notify('Reading: not online after 10 minutes', `Check the Netlify deployment. ${title}`);
}

async function main() {
    const args = process.argv.slice(2);
    if (args[0] === '--wait') return waitUntilOnline(args[1], args[2]);

    const local = args[0] === '--local';
    const [url = '', note = '', title = ''] = local ? args.slice(1) : args;
    if (local) {
        const link = await add(root, url, note, title);
        return console.log(`Added "${link.title}" (not published)`);
    }

    prepareClone();
    const link = await add(clone, url, note, title);
    git(clone, 'add', 'src/content/reading');
    git(clone, 'commit', '-m', 'chore(reading): add a link');
    git(clone, 'push');

    // In the background, so that the terminal or Raycast is free during the deployment.
    spawn(process.execPath, [fileURLToPath(import.meta.url), '--wait', link.url, link.title], {
        detached: true,
        stdio: 'ignore',
    }).unref();
    console.log(`Pushed "${link.title}". A notification follows once it is online.`);
}

main().catch((error: Error & { stderr?: string }) => {
    notify('Reading: link not added', oneLine(error.stderr || error.message));
    process.exitCode = 1;
});
