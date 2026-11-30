import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
const projects = defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/projects' }), schema: z.object({
 title: z.string(), description: z.string(), status: z.string(), placeholder: z.boolean().default(false), featured: z.boolean().default(false),
 problem: z.string(), solution: z.string(), features: z.array(z.string()), technologies: z.array(z.string()), implementation: z.string(), lessons: z.string(),
 repository: z.url().optional(), live: z.url().optional(), writeup: z.url().optional(),
 media: z.array(z.object({ type: z.enum(['image','video']), src: z.string(), alt: z.string(), poster: z.string().optional(), caption: z.string().optional() })).default([])
}) });
export const collections = { projects };



