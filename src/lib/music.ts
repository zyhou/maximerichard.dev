import { getCollection } from 'astro:content';

export async function getMusicYears() {
    const years = await getCollection('music');
    return years.sort((a, b) => Number(b.id) - Number(a.id));
}
