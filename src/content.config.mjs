import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const collections = {
  jyotirlingas: defineCollection({
    loader: glob({ pattern: '*.md', base: './content/en' }),
    schema: z.object({
      slug: z.string().min(1),
      title: z.string().min(1),
      location: z.string().min(1),
      summary: z.string().trim().min(1),
      status: z.string().min(1),
      correctionUrl: z.string().url(),
      reviewer: z.string().min(1).nullable(),
      source: z.object({ title: z.string().min(1), url: z.string().url() }),
      episodes: z.array(z.object({
        title: z.string().min(1), text: z.string().min(1), verses: z.string().min(1),
        source: z.object({ title: z.string().min(1), url: z.string().url() }).optional()
      })).min(2)
    })
  })
};
