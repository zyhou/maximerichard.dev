import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Link = CollectionEntry<'reading'>['data']['links'][number] & { id: string; source: string };

const slug = (text: string) =>
    text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 60);

/** Years with at least one link, newest first. Links of a same day keep the order of the file. */
export async function getReadingYears() {
    const used = new Map<string, number>();
    return (await getCollection('reading'))
        .filter((entry) => entry.data.links.length)
        .sort((a, b) => Number(b.id) - Number(a.id))
        .map((entry) => ({
            year: entry.id,
            links: entry.data.links
                .toSorted((a, b) => b.date.localeCompare(a.date))
                .map((link): Link => {
                    const base = `${link.date}-${slug(link.title)}`;
                    const count = (used.get(base) ?? 0) + 1;
                    used.set(base, count);
                    const id = count > 1 ? `${base}-${count}` : base;
                    return { ...link, id, source: new URL(link.url).hostname.replace(/^www\./, '') };
                }),
        }));
}
