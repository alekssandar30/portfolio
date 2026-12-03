import { defineCollection, z } from "astro:content";

const visibility = z.enum(["public", "anonymized", "private", "unknown"]);

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    industry: z.string(),
    visibility,
    featured: z.boolean().default(false),
    summary: z.string(),
    role: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    responsibilities: z.array(z.string()).optional(),
    outcomes: z.array(z.string()).optional(),
    client: z.string().optional(),
    location: z.string().optional(),
    startYear: z.number().optional(),
    endYear: z.number().optional(),
    // Display period, e.g. "Feb 2023 – Nov 2024". Takes precedence over years.
    period: z.string().optional(),
    links: z
      .object({
        website: z.string().url().optional(),
        github: z.string().url().optional(),
      })
      .optional(),
    needsVerification: z.array(z.string()).optional(),
  }),
});

const notes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.boolean().default(false),
    pubDate: z.date().optional(),
    topics: z.array(z.string()).default([]),
  }),
});

export const collections = {
  projects,
  notes,
};
