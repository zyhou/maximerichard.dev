import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Race = CollectionEntry<'running'>['data']['races'][number];
export type Shoe = CollectionEntry<'running'>['data']['shoes'][number];

const distances = [
    { label: '5K', km: 5, official: 5, tint: 'mint' },
    { label: '10K', km: 10, official: 10, tint: 'blueberry' },
    { label: 'Half', km: 21, official: 21.0975, tint: 'peach' },
    { label: 'Marathon', km: 42, official: 42.195, tint: 'plum' },
];

const seconds = (time: string) => time.split(':').reduce((total, part) => total * 60 + Number(part), 0);

function pace(time: string, km: number) {
    const perKm = Math.round(seconds(time) / km);
    return `${Math.floor(perKm / 60)}:${String(perKm % 60).padStart(2, '0')}`;
}

export async function getRunning() {
    const years = (await getCollection('running')).sort((a, b) => Number(b.id) - Number(a.id));
    const races = years.flatMap((year) => year.data.races).sort((a, b) => b.date.localeCompare(a.date));
    const shoes = years.flatMap((year) => year.data.shoes);
    const start = years.find((year) => year.data.start)?.data.start;
    const personalBests = distances.flatMap(({ label, km, official, tint }) => {
        const [race] = races
            .filter((r) => r.surface === 'road' && r.km === km)
            .sort((a, b) => seconds(a.time) - seconds(b.time));
        return race ? [{ label, tint, race, pace: pace(race.time, official) }] : [];
    });
    return { races, shoes, start, personalBests };
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions) {
    return new Date(date).toLocaleDateString('en-US', { timeZone: 'UTC', ...options });
}
