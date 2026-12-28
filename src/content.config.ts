import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    tagline: z.string(),
    /** Optional search-result title and description; fall back to title and tagline. */
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    category: z.enum(['AEM', 'RTCDP', 'AJO', 'Adobe Target', 'EDS']),
    level: z.enum(['Beginner', 'Intermediate', 'Advanced', 'Beginner to Advanced']),
    duration: z.string(),
    deliveryMode: z.string(),
    instructor: z.enum(['Sumit Yadav', 'Gaurav Agarwal']).default('Sumit Yadav'),
    pacingOptions: z
      .array(
        z.object({
          label: z.string(),
          schedule: z.string(),
        })
      )
      .default([]),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    prerequisites: z.array(z.string()).default([]),
    whoIsThisFor: z.array(z.string()).default([]),
    outcomes: z.array(z.string()).default([]),
    curriculum: z.array(
      z.object({
        module: z.string(),
        topics: z.array(z.string()),
      })
    ),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    author: z.enum(['Sumit Yadav', 'Gaurav Agarwal']),
    reviewedBy: z.enum(['Sumit Yadav', 'Gaurav Agarwal']).optional(),
    publishDate: z.coerce.date(),
    modifiedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    ogImage: z.string().optional(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url(),
        })
      )
      .default([]),
  }),
});

export const collections = { courses, blog };
