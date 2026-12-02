#!/usr/bin/env node
// Creates a new note from a template.
//
//   npm run new -- writeup "TryHackMe: Domino"
//   npm run new -- kb "Insecure deserialization"
//   npm run new -- journal              today's learning log (private, never committed)
//   npm run new -- journal "Title"      same, with a title
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const KINDS = {
  writeup: { template: 'writeup.template.md', dir: 'src/content/writeups', needsTitle: true },
  kb: { template: 'knowledge-base.template.md', dir: 'src/content/knowledge-base', needsTitle: true },
  journal: { template: 'journal.template.md', dir: 'private/journal', needsTitle: false },
};

const usage = `Usage:
  npm run new -- writeup "Title"
  npm run new -- kb "Title"
  npm run new -- journal ["Title"]`;

const [kind, ...rest] = process.argv.slice(2);
const spec = KINDS[kind];
if (!spec) {
  console.error(usage);
  process.exit(1);
}

// YYYY-MM-DD in your own time zone (not UTC).
const today = new Date().toLocaleDateString('en-CA');

let title = rest.join(' ').trim();
if (!title) {
  if (spec.needsTitle) {
    console.error(`Please give the note a title.\n${usage}`);
    process.exit(1);
  }
  title = `Learning log ${today}`;
}
if (title.length > 120) {
  console.error('Title is too long (120 characters max).');
  process.exit(1);
}

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

const slug = kind === 'journal' ? (rest.length ? `${today}-${slugify(title)}` : today) : slugify(title);
if (!slug) {
  console.error('That title has no letters or digits to build a file name from.');
  process.exit(1);
}

const dir = join(root, spec.dir);
mkdirSync(dir, { recursive: true });
const target = join(dir, `${slug}.md`);
if (existsSync(target)) {
  console.error(`Already exists: ${relative(root, target)}`);
  process.exit(1);
}

const template = readFileSync(join(root, 'templates', spec.template), 'utf8');
// JSON.stringify gives a safely quoted YAML string, even if the title has colons or quotes.
const body = template.split('{{title}}').join(JSON.stringify(title)).split('{{date}}').join(today);
writeFileSync(target, body, { flag: 'wx' });

console.log(`Created ${relative(root, target)}`);
if (kind !== 'journal') console.log('It starts as draft: true. Set draft: false when it is ready to publish.');
