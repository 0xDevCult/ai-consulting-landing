import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1);

const team = defineCollection({
  loader: file("src/content/team.yaml"),
  schema: ({ image }) =>
    z
      .object({
        id: text,
        order: z.number().int().positive(),
        name: text,
        role: text,
        bio: text,
        photo: image(),
        links: z.array(z.object({ label: text, href: z.url() }).strict()).default([]),
      })
      .strict(),
});

const steps = defineCollection({
  loader: file("src/content/steps.yaml"),
  schema: z
    .object({
      id: text,
      number: z.number().int().min(1).max(5),
      phase: text,
      timing: text.optional(),
      title: text,
      body: z.array(text).min(1),
      note: text.optional(),
    })
    .strict(),
});

const principles = defineCollection({
  loader: file("src/content/principles.yaml"),
  schema: z
    .object({ id: text, order: z.number().int().positive(), title: text, body: text })
    .strict(),
});

const flowNode = z
  .object({ title: text, body: text.optional(), kind: z.enum(["agent", "human", "accent"]) })
  .strict();

const cases = defineCollection({
  loader: file("src/content/cases.yaml"),
  schema: z
    .object({
      id: text,
      order: z.number().int().positive(),
      context: text,
      title: text,
      body: z.array(text).min(1),
      flowLabel: text,
      flowVertical: z.boolean().default(false),
      flow: z.array(flowNode).min(2),
      flowNote: text.optional(),
      highlights: z.array(z.object({ title: text, body: text }).strict()).default([]),
    })
    .strict(),
});

const resources = defineCollection({
  loader: glob({ base: "./src/content/resources", pattern: "*.md" }),
  schema: z
    .object({
      title: text,
      description: text,
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      draft: z.boolean().default(false),
    })
    .strict(),
});

export const collections = { team, steps, principles, cases, resources };
