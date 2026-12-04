import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
<<<<<<< HEAD
import { domain as domainSchema, role as roleSchema, topic as topicSchema, command as commandSchema, lab as labSchema } from './lib/kms-schema.mjs';
=======
>>>>>>> 9b2ab8fad38a80a4ff47154df674011904fdb820

// Allowed filter categories. Add new ones here and they appear automatically
// as filter chips on the /writeups and /knowledge-base index pages.
export const CATEGORIES = [
  'PortSwigger',
  'TryHackMe',
  'Web',
  'Chaining',
  'Whitebox',
  'Reporting',
] as const;

// Links from data files must be https so a typo can never ship a javascript: link.
const httpsUrl = z
  .string()
  .url()
  .refine((u) => u.startsWith('https://'), 'Use https:// links only');

// Ids are used as localStorage keys, so keep them boring.
const itemId = z.string().regex(/^[a-z0-9][a-z0-9-]{0,59}$/, 'lowercase letters, digits and dashes only');

// ---------------------------------------------------------------------------
// Public write-ups and knowledge-base notes (Markdown)
//   visibility: private hides an entry from the PUBLIC SITE only.
//   The .md file is still in your repo. For notes that must never be public,
//   keep them in the gitignored private/ folder (see private/README.md).
// ---------------------------------------------------------------------------
const entrySchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  categories: z.array(z.enum(CATEGORIES)).default([]),
  tags: z.array(z.string()).default([]),
  severity: z.enum(['Info', 'Low', 'Medium', 'High', 'Critical']).optional(),
  visibility: z.enum(['public', 'private']).default('public'),
  draft: z.boolean().default(false),
});

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: entrySchema,
});

const knowledgeBase = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge-base' }),
  schema: entrySchema,
});

// ---------------------------------------------------------------------------
// Revision hub: one JSON file per tool (admin view only)
// ---------------------------------------------------------------------------
const level = z.object({
  goal: z.string(),
  concepts: z.array(z.string()).min(1),
  commands: z.array(z.object({ cmd: z.string(), note: z.string() })).default([]),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tools' }),
  schema: z.object({
    name: z.string(),
    category: z.string(),
    aliases: z.array(z.string()).default([]),
    tagline: z.string(),
    // Optional: your own honest rating. Shown as a small badge on the PUBLIC skill chip.
    selfLevel: z.enum(['Basic', 'Intermediate', 'Advanced', 'Expert']).optional(),
    levels: z.object({
      basic: level,
      intermediate: level,
      advanced: level,
      expert: level,
    }),
    scenarios: z
      .array(z.object({ title: z.string(), context: z.string(), approach: z.array(z.string()), outcome: z.string() }))
      .default([]),
    chains: z
      .array(
        z.object({
          title: z.string(),
          steps: z.array(z.object({ tool: z.string(), cmd: z.string(), why: z.string() })),
        }),
      )
      .default([]),
    alternatives: z.array(z.object({ name: z.string(), useWhen: z.string() })).default([]),
    pitfalls: z.array(z.string()).default([]),
    interviewQs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

// ---------------------------------------------------------------------------
// Explore tracks: learning -> tools -> practice -> checkpoint
// ---------------------------------------------------------------------------
const tracks = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/tracks' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
    estimatedWeeks: z.number().int().positive(),
    order: z.number().int().default(99),
    prerequisites: z.array(z.string()).default([]),
    stages: z.array(
      z.object({
        id: itemId,
        kind: z.enum(['learn', 'tools', 'practice', 'checkpoint']),
        title: z.string(),
        goal: z.string(),
        items: z.array(
          z.object({
            id: itemId,
            text: z.string(),
            platform: z.string().optional(),
            url: httpsUrl.optional(),
          }),
        ),
      }),
    ),
    writeupIdeas: z.array(z.string()).default([]),
    nextTracks: z.array(z.string()).default([]),
  }),
});

// ---------------------------------------------------------------------------
// Private learning log (admin view only). Lives in the gitignored private/ folder.
// ---------------------------------------------------------------------------
const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './private/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['learning', 'practice', 'life']).default('learning'),
    hours: z.number().min(0).max(24).default(0),
    topics: z.array(z.string()).default([]),
  }),
});

<<<<<<< HEAD
// ---------------------------------------------------------------------------
// Career map (admin only): domains and roles. One JSON file each.
// ---------------------------------------------------------------------------
const domains = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/domains' }),
  schema: domainSchema,
});
const roles = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/roles' }),
  schema: roleSchema,
});

const topics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/topics' }),
  schema: topicSchema,
});

const commands = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/commands' }),
  schema: commandSchema,
});

const labs = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/labs' }),
  schema: labSchema,
});

export const collections = {
  labs,
  domains,
  roles,
  topics,
  commands,
=======
export const collections = {
>>>>>>> 9b2ab8fad38a80a4ff47154df674011904fdb820
  writeups,
  'knowledge-base': knowledgeBase,
  tools,
  tracks,
  journal,
};
