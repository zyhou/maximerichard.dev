import { getCollection } from 'astro:content';

const order = ['about', 'setup', 'info', 'links'];

export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' };

export async function getOrderedPages() {
    const pages = await getCollection('pages');
    return pages.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

/** MDX pages mix text, imports and JSX: keep only the readable text, with absolute links. */
export function toPlainMarkdown(body: string, origin: URL | undefined) {
    return body
        .replace(/^import\s.+$/gm, '')
        .replace(/^<(\w+)[^>]*>[\s\S]*?^<\/\1>/gm, '')
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '_Image: $1_')
        .replace(/\]\((\/[^)]*)\)/g, (_, path) => `](${new URL(path, origin).href})`)
        .replace(/<\/?[a-zA-Z][^>]*>/g, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
