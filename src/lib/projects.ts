import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects, newest first. Drafts are included only in the dev server. */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Projects with a `featured` position, in that order. For the home page. */
export async function getFeatured(): Promise<Project[]> {
	const projects = (await getProjects()).filter(({ data }) => data.featured);
	return projects.sort((a, b) => a.data.featured! - b.data.featured!);
}

export const statusLabel: Record<Project['data']['status'], string> = {
	'in-progress': 'In progress',
	complete: 'Complete',
	archived: 'Archived',
};

/** Filter sections on /projects/, in button order. Add a category here and in content.config.ts. */
export const categoryLabel: Record<Project['data']['category'], string> = {
	engineering: 'Engineering',
	research: 'Research',
	'math-modeling': 'Math Modeling',
};

export const categoryOrder = Object.keys(categoryLabel) as Project['data']['category'][];

export function formatMonth(date: Date): string {
	return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
