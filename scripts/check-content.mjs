// Integrity check for the knowledge-system content (career map for now).
// Run: npm run check:content
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { domain, role, topic, command, lab, REQUIRED_HEADINGS, DEEP_HEADINGS } from '../src/lib/kms-schema.mjs';
import { COMMAND_CATEGORIES } from '../src/data/command-categories.mjs';

const errors = [];
const load = (dir) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => {
      try {
        return { id: f.slice(0, -5), data: JSON.parse(readFileSync(join(dir, f), 'utf8')), file: join(dir, f) };
      } catch (e) {
        errors.push(`${join(dir, f)}: not valid JSON (${e.message})`);
        return null;
      }
    })
    .filter(Boolean);

const domains = load('src/content/domains');
const roles = load('src/content/roles');
const domainIds = new Set(domains.map((d) => d.id));
const roleIds = new Set(roles.map((r) => r.id));
const codes = new Set();

for (const d of domains) {
  const p = domain.safeParse(d.data);
  if (!p.success) errors.push(`${d.file}: ${p.error.issues[0].path.join('.')} ${p.error.issues[0].message}`);
  if (codes.has(d.data.code)) errors.push(`${d.file}: duplicate domain code ${d.data.code}`);
  codes.add(d.data.code);
}

const perDomain = {};
for (const r of roles) {
  const p = role.safeParse(r.data);
  if (!p.success) {
    errors.push(`${r.file}: ${p.error.issues[0].path.join('.')} ${p.error.issues[0].message}`);
    continue;
  }
  if (!domainIds.has(r.data.domain)) errors.push(`${r.file}: unknown domain "${r.data.domain}"`);
  perDomain[r.data.domain] = (perDomain[r.data.domain] ?? 0) + 1;
  if (r.data.status === 'detailed') {
    for (const rel of r.data.related) {
      if (!roleIds.has(rel)) errors.push(`${r.file}: related role "${rel}" does not exist`);
      if (rel === r.id) errors.push(`${r.file}: related role points to itself`);
    }
    if (new Date(r.data.lastReviewed) > new Date()) errors.push(`${r.file}: lastReviewed is in the future`);
  }
}
for (const d of domains) {
  if (d.data.kind === 'career' && !perDomain[d.id]) errors.push(`domain ${d.id} has no roles`);
}

// ---------- topics (Markdown files whose frontmatter is JSON) ----------
const topics = [];
for (const f of readdirSync('src/content/topics').filter((x) => x.endsWith('.md'))) {
  const file = join('src/content/topics', f);
  const m = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  if (!m) { errors.push(`${file}: missing frontmatter`); continue; }
  let data;
  try { data = JSON.parse(m[1]); } catch (e) { errors.push(`${file}: frontmatter must be JSON (${e.message})`); continue; }
  const p = topic.safeParse(data);
  if (!p.success) { errors.push(`${file}: ${p.error.issues[0].path.join('.')} ${p.error.issues[0].message}`); continue; }
  topics.push({ id: f.slice(0, -3), data: p.data, file, body: readFileSync(file, 'utf8').slice(m[0].length) });
}
const topicIds = new Set(topics.map((t) => t.id));
const knowledgeIds = new Set(domains.filter((d) => d.data.kind === 'knowledge').map((d) => d.id));
const normTitle = (s) => s.toLowerCase().replace(/\+/g, 'plus').replace(/[^a-z0-9]+/g, ' ').trim();
const seenTitle = new Map();
for (const t of topics) {
  if (!knowledgeIds.has(t.data.domain)) errors.push(`${t.file}: unknown knowledge domain "${t.data.domain}"`);
  for (const d of t.data.alsoIn) {
    if (!knowledgeIds.has(d)) errors.push(`${t.file}: alsoIn domain "${d}" does not exist`);
    if (d === t.data.domain) errors.push(`${t.file}: alsoIn repeats the home domain`);
  }
  for (const key of ['prerequisites', 'related']) {
    for (const ref of t.data[key]) {
      if (!topicIds.has(ref)) errors.push(`${t.file}: ${key} "${ref}" does not exist`);
      if (ref === t.id) errors.push(`${t.file}: ${key} points to itself`);
    }
  }
  const sub = new Set();
  for (const s of t.data.subtopics) {
    if (sub.has(s.id)) errors.push(`${t.file}: duplicate subtopic id "${s.id}"`);
    sub.add(s.id);
  }
  const nt = normTitle(t.data.title);
  if (seenTitle.has(nt)) errors.push(`${t.file}: same title as ${seenTitle.get(nt)} (a topic must exist once; use alsoIn)`);
  seenTitle.set(nt, t.file);
}
// prerequisite cycles
{
  const state = new Map();
  const byId = new Map(topics.map((t) => [t.id, t]));
  const visit = (id, trail) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { errors.push(`prerequisite cycle: ${[...trail, id].join(' -> ')}`); return; }
    state.set(id, 1);
    for (const p of byId.get(id)?.data.prerequisites ?? []) if (byId.has(p)) visit(p, [...trail, id]);
    state.set(id, 2);
  };
  for (const t of topics) visit(t.id, []);
}
for (const id of knowledgeIds) {
  if (!topics.some((t) => t.data.domain === id)) errors.push(`knowledge domain ${id} has no topics`);
}


// ---------- commands ----------
const commands = load('src/content/commands');
const commandIds = new Set(commands.map((c) => c.id));
const toolIds = new Set(readdirSync('src/content/tools').map((f) => f.replace(/\.json$/, '')));
const catCodes = new Set(COMMAND_CATEGORIES.map((c) => c.code));
const perCat = {};
for (const c of commands) {
  const p = command.safeParse(c.data);
  if (!p.success) { errors.push(`${c.file}: ${p.error.issues[0].path.join('.')} ${p.error.issues[0].message}`); continue; }
  const d = p.data;
  for (const code of [d.category, ...d.alsoIn]) if (!catCodes.has(code)) errors.push(`${c.file}: unknown category ${code}`);
  perCat[d.category] = (perCat[d.category] ?? 0) + 1;
  for (const dom of d.domains) if (!knowledgeIds.has(dom)) errors.push(`${c.file}: unknown knowledge domain "${dom}"`);
  if (d.tool && !toolIds.has(d.tool)) errors.push(`${c.file}: tool "${d.tool}" is not in src/content/tools`);
  if (d.depth === 'full') {
    for (const r of d.related) {
      if (!commandIds.has(r)) errors.push(`${c.file}: related command "${r}" does not exist`);
      if (r === c.id) errors.push(`${c.file}: related command points to itself`);
    }
    if (d.platform === 'windows-cmd' && /^(Get|Set|Test)-/.test(d.name)) errors.push(`${c.file}: PowerShell cmdlet marked as Windows CMD`);
    if (d.platform === 'powershell' && !/^[A-Z][a-z]+-[A-Za-z]+/.test(d.name)) errors.push(`${c.file}: "${d.name}" does not look like a PowerShell cmdlet`);
  }
}
for (const code of catCodes) if (!perCat[code]) errors.push(`command category ${code} has no commands`);
// topic -> command / tool / role links, and the rules for written pages
const roleIdSet = new Set(roles.map((r) => r.id));
for (const t of topics) {
  for (const c of t.data.commands) if (!commandIds.has(c)) errors.push(`${t.file}: command "${c}" does not exist`);
  for (const x of t.data.tools) if (!toolIds.has(x)) errors.push(`${t.file}: tool "${x}" does not exist`);
  for (const r of t.data.roles) if (!roleIdSet.has(r)) errors.push(`${t.file}: role "${r}" does not exist`);
  if (t.data.written) {
    const headings = new Set([...t.body.matchAll(/^##\s+(.+?)\s*$/gm)].map((h) => h[1]));
    for (const need of REQUIRED_HEADINGS[t.data.tier]) if (!headings.has(need)) errors.push(`${t.file}: written ${t.data.tier} page is missing the "## ${need}" section`);
    if (t.data.depth === 'deep') for (const need of DEEP_HEADINGS) if (![...headings].some((h) => h === need || h.startsWith(need))) errors.push(`${t.file}: deep-dive page is missing the "## ${need}" section`);
    if (t.data.references.length === 0) errors.push(`${t.file}: a written page needs at least one reference`);
    if (!t.data.lastReviewed) errors.push(`${t.file}: a written page needs lastReviewed`);
    if (t.body.trim().length < 400) errors.push(`${t.file}: marked written but the body is almost empty`);
  } else if (t.body.trim().length > 0) {
    errors.push(`${t.file}: has a body but written is false`);
  }
}

// ---------- labs ----------
const labs = load('src/content/labs');
const labIds = new Set(labs.map((l) => l.id));
const allowedIp = (ip) => {
  const [a, b, c] = ip.split('.').map(Number);
  if ([a, b, c, ...ip.split('.').map(Number)].some((n) => n > 255)) return true; // not an address (version numbers etc.)
  return a === 10 || a === 127 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
    (a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113);
};
const strings = (v) => (typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : []);
const topicLabs = new Map();
for (const l of labs) {
  const p = lab.safeParse(l.data);
  if (!p.success) { errors.push(`${l.file}: ${p.error.issues[0].path.join('.')} ${p.error.issues[0].message}`); continue; }
  const d = p.data;
  if (!knowledgeIds.has(d.domain)) errors.push(`${l.file}: unknown knowledge domain "${d.domain}"`);
  for (const t of d.topics) {
    if (!topicIds.has(t)) errors.push(`${l.file}: topic "${t}" does not exist`);
    topicLabs.set(t, (topicLabs.get(t) ?? 0) + 1);
  }
  for (const c of d.commands) if (!commandIds.has(c)) errors.push(`${l.file}: command "${c}" does not exist`);
  for (const x of d.tools) if (!toolIds.has(x)) errors.push(`${l.file}: tool "${x}" does not exist`);
  // Safety rules: only private or documentation addresses, and no links outside the references list.
  const text = strings({ ...d, references: undefined, lastReviewed: undefined });
  for (const str of text) {
    for (const ip of str.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) ?? []) if (!allowedIp(ip)) errors.push(`${l.file}: "${ip}" is a public-looking address; use 10.x, 192.168.x or a documentation range`);
    if (/https?:\/\//i.test(str)) errors.push(`${l.file}: links belong in references, not in the lab text`);
    if (/\b(password|passwd|api[_-]?key|secret|token)\s*[:=]\s*\S{4,}/i.test(str)) errors.push(`${l.file}: looks like a credential in the text`);
  }
  if (d.environment.kind === 'sample-data' && d.authorisation.length < 20) errors.push(`${l.file}: sample-data lab needs an authorisation note`);
}
for (const t of topics) for (const x of t.data.labs) if (!labIds.has(x)) errors.push(`${t.file}: lab "${x}" does not exist`);
const fullCmds = commands.filter((c) => c.data.depth === 'full');
console.log(`knowledge domains: ${knowledgeIds.size}, topics: ${topics.length} (${topics.filter((t) => t.data.written).length} written, ${topics.filter((t) => t.data.depth === "deep").length} deep dives)`);
console.log(`commands: ${commands.length} in ${catCodes.size} categories (${fullCmds.length} full, ${fullCmds.filter((c) => c.data.verification.status === 'verified').length} flag-checked)`);

console.log(`labs: ${labs.length} covering ${topicLabs.size} topics`);
const detailed = roles.filter((r) => r.data.status === 'detailed').length;
console.log(`domains: ${domains.length}, roles: ${roles.length} (${detailed} detailed, ${roles.length - detailed} planned)`);
if (errors.length) {
  console.error(`\n${errors.length} content problem(s):`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log('content check passed');
