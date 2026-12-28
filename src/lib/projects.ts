import { getCollection } from 'astro:content';

export async function getOrderedProjects() {
    const projects = await getCollection('projects');
    return projects.map((project) => project.data).sort((a, b) => a.order - b.order);
}
