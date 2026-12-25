import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per project: src/content/projects/<project-name>/index.md
// The folder name becomes the URL: /projects/<project-name>
const projects = defineCollection({
	loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			summary: z.string(),
			// Used for sorting, and shown as a month unless `when` is set.
			date: z.coerce.date(),
			// Optional display text for longer projects, e.g. "Sep 2026 – present".
			when: z.string().optional(),
			role: z.string(),
			team: z.string().optional(),
			tools: z.array(z.string()),
			status: z.enum(['in-progress', 'complete', 'archived']),
			// Section used by the filter on /projects/. Labels and order live in src/lib/projects.ts.
			category: z.enum(['engineering', 'research', 'math-modeling']),
			tags: z.array(z.string()).default([]),
			links: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
			// Thumbnail on the home page and project list.
			cover: image().optional(),
			// The cover's own background color, when it isn't white, so its frame matches.
			coverBackground: z.string().optional(),
			// Position on the home page (1 = first). Leave out to keep the project off it.
			featured: z.number().int().positive().optional(),
			// Drafts show in `npm run dev` but are left out of the production build.
			draft: z.boolean().default(false),
		}),
});

export const collections = { projects };
