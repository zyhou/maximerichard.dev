export const textHeaders = { 'Content-Type': 'text/plain; charset=utf-8' };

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
