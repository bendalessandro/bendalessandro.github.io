import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects, newest first. Drafts are included only in the dev server. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const statusLabel: Record<Project['data']['status'], string> = {
	'in-progress': 'In progress',
	complete: 'Complete',
	archived: 'Archived',
};

export function formatMonth(date: Date): string {
	return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
