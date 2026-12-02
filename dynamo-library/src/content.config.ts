import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    dateDisplay: z.string().trim().min(1),
    tags: z.array(z.string().trim().min(1)),
    category: z.string().trim().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    language: z.enum(["en", "ru"]),
    sourceUrl: z.string().url(),
    sourceFields: z.record(z.string(), z.string()),
    links: z.array(
      z.object({
        label: z.string().trim().min(1),
        url: z.string().url(),
        kind: z.enum(["source", "external", "internal"]),
      }),
    ),
    attachments: z.array(
      z.object({
        label: z.string().trim().min(1),
        url: z.string().trim().min(1),
        kind: z.enum(["image", "animation", "download"]),
        sizeBytes: z.number().int().nonnegative(),
      }),
    ),
  }),
});

export const collections = { articles };
