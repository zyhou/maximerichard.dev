import { getCollection } from 'astro:content';

export async function getOrderedPages() {
    const pages = await getCollection('pages');
    return pages.sort((a, b) => a.data.order - b.data.order);
}
