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
      originalText: z.object({
        edition: z.string().min(1), url: z.string().url(), license: z.string().min(1), licenseUrl: z.string().url(),
        verses: z.array(z.object({
          number: z.string().regex(/^[1-9]\d*$/), devanagari: z.string().min(1), iast: z.string().min(1), gloss: z.string().min(1)
        })).min(2).max(3)
      }).optional(),
      festivals: z.array(z.object({ name: z.string().min(1), source: z.string().min(1), url: z.string().url() })).min(1).optional(),
      history: z.array(z.object({ date: z.string().min(1), text: z.string().min(1), source: z.string().min(1), url: z.string().url() })).min(1).optional(),
      episodes: z.array(z.object({
        title: z.string().min(1), text: z.string().min(1), verses: z.string().min(1),
        source: z.object({ title: z.string().min(1), url: z.string().url() }).optional()
      })).min(2)
    })
  })
};
