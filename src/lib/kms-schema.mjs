// Shared schemas for the career map (and, in later phases, topics, commands and labs).
// Used by src/content.config.ts (build) and scripts/check-content.mjs (integrity check).
import { z } from 'astro/zod';

export const id = z.string().regex(/^[a-z0-9][a-z0-9-]{0,79}$/, 'lowercase letters, digits and dashes only');
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'use YYYY-MM-DD');
const axis = z.number().int().min(0).max(5);

export const domain = z.object({
  kind: z.enum(['career', 'knowledge']),
  code: z.string().regex(/^[AB]\d{1,2}$/),
  title: z.string(),
  summary: z.string().min(20),
  order: z.number().int(),
  // Your own focus, shown as a small label so the map is not flat. null = no marker.
  focus: z.enum(['current', 'interest']).nullable().default(null),
  focusNote: z.string().optional(),
});

const need = z.enum(['essential', 'useful', 'optional']);

const planned = z.object({
  status: z.literal('planned'),
  domain: id,
  title: z.string(),
});

const detailed = z.object({
  status: z.literal('detailed'),
  domain: id,
  title: z.string(),
  overview: z.string().min(40),
  does: z.string().min(40),
  daily: z.array(z.string()).min(3),
  examples: z.array(z.string()).min(1),
  // Plain text for now. Phase 5 turns these into links to topic pages.
  foundations: z.array(z.string()).min(1),
  technical: z.array(z.string()).min(1),
  languages: z.array(z.object({ name: z.string(), need })).default([]),
  environments: z.array(z.string()).min(1),
  tools: z.array(z.string()).default([]),
  projects: z.array(z.string()).min(1),
  // Names of certifications people commonly use. This does not claim any is required.
  certifications: z.array(z.string()).default([]),
  progression: z.object({ beginner: z.string(), intermediate: z.string(), advanced: z.string() }),
  related: z.array(id).default([]),
  trends: z.array(z.string()).min(1),
  suits: z.string().min(10), // who tends to enjoy this role
  lessSuited: z.string().min(10), // who may not
  // 0-5 on each axis so roles can be compared. Not every role needs a 5.
  profile: z.object({
    programming: axis,
    networking: axis,
    systems: axis,
    research: axis,
    writing: axis,
    pressure: axis,
  }),
  lastReviewed: isoDate,
});

export const role = z.discriminatedUnion('status', [planned, detailed]);

export const PROFILE_AXES = ['programming', 'networking', 'systems', 'research', 'writing', 'pressure'];
export const AXIS_LABEL = {
  programming: 'Programming',
  networking: 'Networking',
  systems: 'Operating systems',
  research: 'Research depth',
  writing: 'Writing and reporting',
  pressure: 'Time pressure',
};

// ---------- knowledge topics ----------
// Phase 3 stores the outline of each topic (where it sits, how hard, what comes first).
// Phase 5 fills in the Markdown body and adds commands, labs, roles and references.
export const DIFFICULTY = ['beginner', 'intermediate', 'advanced', 'research'];
export const IMPORTANCE = ['core', 'recommended', 'optional'];
export const TIERS = ['full', 'compact', 'stub'];

// Only reputable hosts may be cited. Add a host here deliberately, never by accident.
export const REFERENCE_HOSTS = [
  'owasp.org', 'cheatsheetseries.owasp.org', 'portswigger.net', 'nist.gov', 'csrc.nist.gov', 'attack.mitre.org',
  'cwe.mitre.org', 'cve.org', 'nvd.nist.gov', 'man7.org', 'learn.microsoft.com', 'docs.python.org',
  'developer.mozilla.org', 'rfc-editor.org', 'docs.aws.amazon.com', 'cloud.google.com', 'docs.docker.com',
  'kubernetes.io', 'openssf.org', 'nmap.org', 'wireshark.org', 'tryhackme.com',
  // learning platforms and community references (added for deep-dive pages)
  'academy.hackthebox.com', 'hackthebox.com', 'book.hacktricks.wiki', 'github.com', 'hackerone.com', 'pentesterlab.com',
  'cheatsheetseries.owasp.org', 'mitre.org', 'cisa.gov', 'sans.org', 'ietf.org',
  // official language/tool documentation (added for the programming-language learning-path pages)
  'en.cppreference.com', 'docs.oracle.com', 'doc.rust-lang.org', 'go.dev', 'gnu.org', 'overthewire.org',
  'felixcloutier.com', 'w3schools.com', 'certificate.transparency.dev', 'letsencrypt.org', 'fidoalliance.org',
  'developers.google.com', 'introtodeeplearning.com', '3blue1brown.com', 'aiindex.stanford.edu', 'openid.net',
  'scikit-learn.org', 'cisecurity.org',
];
export const reference = z.object({
  title: z.string().min(3),
  url: z
    .string()
    .url()
    .refine((u) => u.startsWith('https://'), 'https only')
    .refine((u) => {
      const host = new URL(u).hostname;
      return REFERENCE_HOSTS.some((h) => host === h || host.endsWith('.' + h));
    }, 'host is not on the reference allowlist (see REFERENCE_HOSTS)'),
  kind: z.enum(['official', 'standard', 'paper', 'tutorial']),
});

// Headings a written page must contain (the 24-part template, adapted to how deep the page is).
export const REQUIRED_HEADINGS = {
  full: ['Definition', 'Why it matters', 'Core concepts', 'How it works', 'Attack scenarios', 'Defences', 'Revision questions'],
  compact: ['Definition', 'Why it matters', 'How it works', 'Defences'],
  stub: ['Definition'],
};

// Extra sections every deep-dive page must have (on top of its tier's list).
export const DEEP_HEADINGS = ['Mental model', 'Deep dive', 'Whitebox: source to sink', 'Practise this', 'Chains', 'Study real reports', 'Interview questions'];

export const topic = z.object({
  domain: id, // knowledge domain id
  subject: z.string().min(2),
  title: z.string().min(2),
  order: z.number().int().default(0), // position in the curriculum
  difficulty: z.enum(DIFFICULTY),
  importance: z.enum(IMPORTANCE),
  tier: z.enum(TIERS),
  prerequisites: z.array(id).default([]),
  subtopics: z.array(z.object({ id, title: z.string().min(2) })).default([]),
  // Other domains where this same topic is also listed. The topic still exists only once.
  alsoIn: z.array(id).default([]),
  related: z.array(id).default([]),
  commands: z.array(id).default([]), // command ids
  tools: z.array(id).default([]), // ids from the tools collection
  roles: z.array(id).default([]), // career role ids
  labs: z.array(id).default([]), // lab ids (Phase 7)
  references: z.array(reference).default([]),
  // false until the page body is written (Phase 5). Pages say so instead of showing filler.
  written: z.boolean().default(false),
  // 'deep' = rewritten to the deep-dive standard (docs/CONTENT-PLAN.md): mental model, internals, whitebox, practice plan, resources.
  depth: z.enum(['standard', 'deep']).default('standard'),
  lastReviewed: isoDate.optional(),
});

// ---------- commands ----------
export const PLATFORMS = ['linux', 'windows-cmd', 'powershell', 'aws', 'azure', 'gcp', 'kubectl', 'docker', 'tool'];
const cat = z.string().regex(/^C\d{1,2}$/);
const example = z.object({ cmd: z.string().min(1), explain: z.string().min(5) });

// A command is only "verified" when its flags were checked against a real manual or help text, and we say which and when.
const verification = z.discriminatedUnion('status', [
  z.object({ status: z.literal('verified'), method: z.literal('installed-help'), tool: z.string().min(2), checked: isoDate }),
  z.object({ status: z.literal('unverified') }),
]);

const commandBase = {
  name: z.string().min(1),
  platform: z.enum(PLATFORMS),
  category: cat,
  alsoIn: z.array(cat).default([]),
  domains: z.array(id).min(1),
  what: z.string().min(10),
  tool: id.optional(), // id of an entry in the tools collection, when there is one
  verification,
};

export const command = z.discriminatedUnion('depth', [
  z.object({ depth: z.literal('outline'), ...commandBase }),
  z.object({
    depth: z.literal('full'),
    ...commandBase,
    why: z.string().min(10),
    syntax: z.string().min(3),
    flags: z.array(z.object({ flag: z.string().min(1), meaning: z.string().min(5) })).min(1),
    examples: z.object({ basic: example, intermediate: example.optional(), advanced: example.optional() }),
    sampleOutput: z.string().min(1),
    outputExplained: z.string().min(5),
    commonErrors: z.array(z.object({ error: z.string(), cause: z.string(), fix: z.string() })).min(1),
    securityUses: z.array(z.string()).min(1),
    related: z.array(id).default([]),
    exercise: z.string().min(10),
    safety: z.string().min(5),
    // How scripts/verify-commands.mjs can check the flags: the help command to run, e.g. ["ls"] or ["nc","-h"].
    check: z.array(z.string()).optional(),
  }),
]);

// ---------- practical labs (Phase 7) ----------
// Every lab runs in an environment the learner owns or that exists for training. A lab without a stated authorisation
// does not validate, and lab text may not contain public IP addresses or links (links go in references).
export const ENV_KINDS = ['own-vm', 'own-machine', 'training-platform', 'sample-data'];
export const ENV_LABEL = {
  'own-vm': 'Your own virtual machine',
  'own-machine': 'Your own computer',
  'training-platform': 'Training platform',
  'sample-data': 'Sample data supplied here',
};
export const lab = z.object({
  title: z.string().min(5),
  domain: id,
  topics: z.array(id).min(1),
  difficulty: z.enum(DIFFICULTY),
  minutes: z.number().int().min(10).max(480),
  objective: z.string().min(30),
  prerequisites: z.array(z.string().min(3)).min(1),
  environment: z.object({
    kind: z.enum(ENV_KINDS),
    name: z.string().min(3),
    setup: z.array(z.string().min(5)).min(1),
  }),
  // Who has given permission for the activity. For your own machine this says so plainly.
  authorisation: z.string().min(20),
  // Optional synthetic data for sample-data labs. Must use documentation or private addresses only.
  sample: z.object({ title: z.string().min(3), text: z.string().min(20) }).optional(),
  steps: z.array(z.string().min(10)).min(3).max(20),
  observations: z.array(z.string().min(10)).min(2).max(15),
  questions: z.array(z.string().min(10)).min(2).max(10),
  evidence: z.string().min(20), // what to write down or save as proof you did it
  safety: z.string().min(20),
  commands: z.array(id).default([]),
  tools: z.array(id).default([]),
  references: z.array(reference).min(1),
  lastReviewed: isoDate,
});
