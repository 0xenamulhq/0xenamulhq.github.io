// Phase 1 DRAFT data model for the Knowledge & Learning system.
// Not wired into the site yet. Phase 2+ will move these into src/content.config.ts
// (collections) and src/lib/ (progress, spaced repetition) without changing this shape.
import { z } from 'astro/zod';

// ---------- shared pieces ----------
export const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/, 'lowercase letters, digits and dashes only');

// Only reputable hosts may be cited. Add a host here deliberately, never by accident.
export const REFERENCE_HOSTS = [
  'owasp.org', 'cheatsheetseries.owasp.org', 'portswigger.net', 'nist.gov', 'csrc.nist.gov', 'attack.mitre.org',
  'cwe.mitre.org', 'cve.org', 'nvd.nist.gov', 'man7.org', 'learn.microsoft.com', 'docs.python.org',
  'developer.mozilla.org', 'rfc-editor.org', 'docs.aws.amazon.com', 'cloud.google.com', 'docs.docker.com',
  'kubernetes.io', 'openssf.org', 'nmap.org', 'wireshark.org', 'tryhackme.com',
];
const httpsUrl = z.string().url().refine((u) => u.startsWith('https://'), 'https only');
const reference = z.object({
  title: z.string().min(3),
  url: httpsUrl.refine((u) => {
    const host = new URL(u).hostname;
    return REFERENCE_HOSTS.some((h) => host === h || host.endsWith('.' + h));
  }, 'host is not on the reference allowlist'),
  kind: z.enum(['official', 'standard', 'paper', 'tutorial']),
});
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const DIFFICULTY = ['beginner', 'intermediate', 'advanced', 'research'];
export const IMPORTANCE = ['core', 'recommended', 'optional']; // essential vs optional
export const TIERS = ['full', 'compact', 'stub']; // how deep the page is (see ARCHITECTURE.md)

// ---------- domains (both the Career Map and the Knowledge Map use these) ----------
export const domain = z.object({
  id,
  kind: z.enum(['career', 'knowledge']),
  code: z.string().regex(/^[AB]\d{1,2}$/), // A1..A12, B1..B22 as in the brief
  title: z.string(),
  summary: z.string().min(20),
  order: z.number().int(),
});

// ---------- career roles ----------
const need = z.enum(['essential', 'useful', 'optional']);
export const role = z.object({
  id,
  domain: id, // -> domain.id (kind career)
  title: z.string(),
  overview: z.string().min(40),
  does: z.string().min(40), // what the professional actually does
  daily: z.array(z.string()).min(3),
  examples: z.array(z.string()).min(1),
  foundations: z.array(id).default([]), // -> topic ids
  technical: z.array(id).default([]), // -> topic ids
  languages: z.array(z.object({ name: z.string(), need })).default([]),
  environments: z.array(z.string()).default([]),
  tools: z.array(z.string()).default([]),
  projects: z.array(z.string()).default([]),
  certifications: z.array(z.string()).default([]), // names only, no claims of "required"
  progression: z.object({ beginner: z.string(), intermediate: z.string(), advanced: z.string() }),
  related: z.array(id).default([]), // -> role ids
  trends: z.array(z.string()).default([]),
  // 0-5 sliders so roles can be compared side by side. Honest, not "everything is 5".
  profile: z.object({
    programming: z.number().int().min(0).max(5),
    networking: z.number().int().min(0).max(5),
    systems: z.number().int().min(0).max(5),
    research: z.number().int().min(0).max(5),
    writing: z.number().int().min(0).max(5),
    pressure: z.number().int().min(0).max(5), // incident / on-call intensity
  }),
  lastReviewed: isoDate,
});

// ---------- topics (Markdown body + this frontmatter) ----------
export const topic = z.object({
  id,
  domain: id, // -> domain.id (kind knowledge)
  subject: z.string(), // grouping inside a domain, e.g. "HTTP"
  title: z.string(),
  difficulty: z.enum(DIFFICULTY),
  importance: z.enum(IMPORTANCE),
  tier: z.enum(TIERS),
  prerequisites: z.array(id).default([]), // -> topic ids
  subtopics: z.array(z.object({ id, title: z.string() })).default([]),
  commands: z.array(id).default([]), // -> command ids
  tools: z.array(id).default([]), // -> existing tool ids (src/content/tools)
  labs: z.array(id).default([]), // -> lab ids
  roles: z.array(id).default([]), // -> role ids
  related: z.array(id).default([]), // -> topic ids
  references: z.array(reference).default([]),
  lastReviewed: isoDate,
});

// Headings a "full" topic page must contain (the 24-part template, adapted). Compact and stub pages need fewer.
export const REQUIRED_HEADINGS = {
  full: ['Definition', 'Why it matters', 'Core concepts', 'How it works', 'Attack scenarios', 'Defences', 'Revision questions'],
  compact: ['Definition', 'Why it matters', 'How it works', 'Defences'],
  stub: ['Definition'],
};

// ---------- commands ----------
export const command = z
  .object({
    id,
    name: z.string(),
    platform: z.enum(['linux', 'windows-cmd', 'powershell', 'aws', 'azure', 'gcp', 'kubectl', 'docker', 'tool']),
    category: z.string().regex(/^C\d{1,2}$/), // C1..C22
    domains: z.array(id).min(1),
    what: z.string().min(10),
    why: z.string().min(10),
    syntax: z.string(),
    flags: z.array(z.object({ flag: z.string(), meaning: z.string() })).default([]),
    examples: z.object({
      basic: z.object({ cmd: z.string(), explain: z.string() }),
      intermediate: z.object({ cmd: z.string(), explain: z.string() }).optional(),
      advanced: z.object({ cmd: z.string(), explain: z.string() }).optional(),
    }),
    sampleOutput: z.string().optional(),
    outputExplained: z.string().optional(),
    commonErrors: z.array(z.object({ error: z.string(), cause: z.string(), fix: z.string() })).default([]),
    securityUses: z.array(z.string()).default([]),
    related: z.array(id).default([]), // -> command ids
    exercise: z.string(),
    safety: z.string(),
    // Never claim syntax is checked unless it names its source and date.
    verification: z.discriminatedUnion('status', [
      z.object({ status: z.literal('verified'), source: httpsUrl, checked: isoDate }),
      z.object({ status: z.literal('unverified') }),
    ]),
  })
  .refine((c) => c.flags.length > 0 || c.platform === 'tool', { message: 'explain the flags and arguments', path: ['flags'] });

// ---------- labs ----------
export const lab = z.object({
  id,
  title: z.string(),
  domain: id,
  topics: z.array(id).min(1),
  difficulty: z.enum(DIFFICULTY),
  objective: z.string().min(10),
  prerequisites: z.array(z.string()).default([]),
  environment: z.object({
    kind: z.enum(['portswigger', 'tryhackme', 'hackthebox', 'local-vm', 'other']),
    note: z.string(),
  }),
  authorizedEnvironmentOnly: z.literal(true), // every lab must say so
  steps: z.array(z.string()).min(2),
  expectedObservations: z.array(z.string()).min(1),
  questions: z.array(z.string()).min(1),
  evidenceGuidance: z.string(),
});

// ---------- progress (browser only, version 2) ----------
export const STATUS = ['not-started', 'reading', 'learning', 'practicing', 'needs-revision', 'understood', 'practically-completed', 'mastered'];
export const SRS_STEPS = [1, 3, 7, 14, 30]; // days

export const progressTopic = z.object({
  status: z.enum(STATUS).default('not-started'),
  mastery: z.number().int().min(0).max(4).default(0), // 0 = not rated, 1-4 as in the brief
  fav: z.boolean().default(false),
  srs: z.object({ step: z.number().int().min(0).max(4), due: isoDate, last: isoDate }).optional(),
});
