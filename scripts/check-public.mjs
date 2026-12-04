#!/usr/bin/env node
// Fails (exit 1) when a PUBLIC build contains anything that should stay private,
// or anything the Content Security Policy would block.
//
//   npm run build && node scripts/check-public.mjs        (or: npm run verify)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { hiddenDir } from './build.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.argv[2] ?? join(root, 'dist'));
const hidden = hiddenDir(); // name of the unlisted admin copy inside dist/, or ''

if (!existsSync(dist)) {
  console.error(`No build found at ${dist}. Run "npm run build" first.`);
  process.exit(2);
}

const TEXT_EXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.txt', '.xml', '.map', '.svg']);
const failures = [];
const fail = (message) => failures.push(message);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function frontmatter(file) {
  const text = readFileSync(file, 'utf8');
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const fm = m[1];
  const rawTitle = fm.match(/^title:\s*(.+)$/m)?.[1]?.trim() ?? '';
  let title = rawTitle;
  try {
    title = JSON.parse(rawTitle);
  } catch {
    title = rawTitle.replace(/^['"]|['"]$/g, '');
  }
  return {
    title,
    draft: /^draft:\s*true\b/m.test(fm),
    isPrivate: /^visibility:\s*private\b/m.test(fm),
  };
}

const files = walk(dist);
const textFiles = files
  .filter((f) => TEXT_EXT.has(extname(f)))
  .map((file) => ({ file, body: readFileSync(file, 'utf8') }));

// The unlisted admin copy lives in dist/<hidden>/. It gets its own rules below; everything else is the public site.
const inHidden = (file) => !!hidden && relative(dist, file).split(/[\\/]/)[0] === hidden;
const publicText = textFiles.filter((t) => !inHidden(t.file));
const hiddenText = textFiles.filter((t) => inHidden(t.file));
const htmlFiles = publicText.filter((t) => t.file.endsWith('.html'));
const hiddenHtml = hiddenText.filter((t) => t.file.endsWith('.html'));
const everything = publicText.map((t) => t.body).join('\n'); // public site only
const everythingAll = textFiles.map((t) => t.body).join('\n'); // public site + hidden copy

// 1. Admin routes must not exist in a public build.
if (existsSync(join(dist, 'admin'))) fail('dist/admin exists: admin pages were built into the public output');

// 2. Markers that only the admin view renders.
for (const marker of ['PRIVATE-NOTE-CANARY', 'Interview prep']) {
  if (everything.includes(marker)) fail(`found admin-only marker in public output: "${marker}"`);
}
if (everythingAll.includes('PRIVATE-NOTE-CANARY')) fail('private canary text found in the hidden admin copy');
// Markup only the admin view renders. (A bundled script may mention these selectors; that is harmless.)
const htmlText = htmlFiles.map((t) => t.body).join('\n');
for (const marker of ['admin-bar', 'data-tool-detail', 'data-open-tool', 'tool-dialog']) {
  if (htmlText.includes(marker)) fail(`found admin-only markup in public HTML: "${marker}"`);
}

// 3. Titles of drafts, private notes and journal entries must not appear anywhere.
const noteDirs = [
  { dir: join(root, 'src/content/writeups'), all: false },
  { dir: join(root, 'src/content/knowledge-base'), all: false },
  { dir: join(root, 'private/journal'), all: true },
];
for (const { dir, all } of noteDirs) {
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    const file = join(dir, name);
    const fm = frontmatter(file);
    if (!fm || !fm.title) continue;
    if (all || fm.draft || fm.isPrivate) {
      if (everythingAll.includes(fm.title) || everythingAll.includes(escapeHtml(fm.title))) {
        fail(`non-public entry leaked: "${fm.title}" (${relative(root, file)})`);
      }
    }
  }
}

// 4. Revision-hub content (tool taglines) must not appear.
const toolsDir = join(root, 'src/content/tools');
if (existsSync(toolsDir)) {
  for (const name of readdirSync(toolsDir)) {
    if (!name.endsWith('.json')) continue;
    try {
      const tool = JSON.parse(readFileSync(join(toolsDir, name), 'utf8'));
      if (tool.tagline && (everything.includes(tool.tagline) || everything.includes(escapeHtml(tool.tagline)))) {
        fail(`revision-hub text leaked from ${name}`);
      }
    } catch {
      /* invalid JSON is caught by the Astro build itself */
    }
  }
}

// 5. CSP: no inline scripts, no javascript: links; and external links must use rel="noopener".
for (const { file, body } of [...htmlFiles, ...hiddenHtml]) {
  const rel = relative(dist, file);
  for (const m of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    if (/\bsrc\s*=/.test(attrs)) continue;
    if (/type\s*=\s*["']application\/ld\+json["']/.test(attrs)) continue;
    fail(`inline <script> in ${rel} (blocked by the Content Security Policy)`);
  }
  if (/href\s*=\s*["']\s*javascript:/i.test(body)) fail(`javascript: link in ${rel}`);
<<<<<<< HEAD
  if (/<[a-z][^>]*\son(?:click|submit|change|input|load|error|focus|blur|keydown|keyup|mouse[a-z]+)\s*=/i.test(body)) fail(`inline event handler in ${rel} (blocked by the Content Security Policy)`);
=======
>>>>>>> 9b2ab8fad38a80a4ff47154df674011904fdb820
  for (const m of body.matchAll(/<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/gi)) {
    if (!/rel\s*=\s*["'][^"']*noopener/i.test(m[0])) fail(`target="_blank" without rel="noopener" in ${rel}`);
  }
}

// 6. The unlisted admin copy.
if (hidden) {
  if (!existsSync(join(dist, hidden, 'index.html'))) fail(`hidden copy missing: dist/${hidden}/index.html`);
  if (!existsSync(join(dist, hidden, 'admin', 'index.html'))) fail(`hidden copy has no admin dashboard: dist/${hidden}/admin/`);

  // Nothing on the public site may point at it.
  for (const t of publicText) {
    if (t.body.includes(hidden)) fail(`the public site mentions the hidden directory: ${relative(dist, t.file)}`);
  }
  // Every hidden page must tell search engines to stay away.
  for (const { file, body } of hiddenHtml) {
    if (!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(body)) fail(`hidden page without noindex: ${relative(dist, file)}`);
  }
  // Private goals must never be in it.
  const goalsFile = join(root, 'private/goals.json');
  if (existsSync(goalsFile)) {
    try {
      for (const g of JSON.parse(readFileSync(goalsFile, 'utf8'))) {
        if (g?.title && everythingAll.includes(g.title)) fail(`private goal leaked: "${g.title}"`);
      }
    } catch {
      /* unreadable goals file: nothing to compare */
    }
  }
}

if (failures.length) {
  console.error(`\nPublic build check FAILED (${failures.length}):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `Public build check passed (${htmlFiles.length} public and ${hiddenHtml.length} hidden HTML files scanned, no private content or CSP problems found).`,
);
