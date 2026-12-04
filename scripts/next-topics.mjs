// Lists topics still needing work, in priority order, for the automated content task.
// A topic needs work if it is not written, or is written at standard depth but is
// a vulnerability/technique topic that deserves a deep dive.
// Priority: web & API first, then offensive-relevant, then foundations, then the rest.
// Within a tier: attack/technique topics first, then by domain, then by `order`.
// Usage: node scripts/next-topics.mjs [count]
import fs from 'node:fs';
import path from 'node:path';

const dir = 'src/content/topics';
const domOrder = ['b5', 'b6', 'b7', 'b9', 'b8', 'b22', 'b1', 'b2', 'b3', 'b4',
  'b11', 'b12', 'b13', 'b14', 'b15', 'b16', 'b17', 'b18', 'b10', 'b19', 'b20', 'b21'];
const domRank = (dom) => { const m = /^(b\d+)/.exec(dom || ''); const i = m ? domOrder.indexOf(m[1]) : -1; return i < 0 ? 999 : i; };

// A topic worth the full deep-dive (attack-focused) standard.
const DEEP_RE = /(inject|xss|csrf|ssrf|xxe|forger|traversal|upload|smuggl|cache|deserial|pollution|race|oauth|jwt|idor|bola|access-control|authentication|authoriz|redirect|clickjack|cors|template|graphql|business-logic|dom-based|host-header|privilege|escalat|poison|nosql|\bsql\b|exploit|bypass|attack|vulnerab|session|token|mfa|password|kerberos|ntlm|relay|phishing|malware|forensic|detection)/i;

const rows = [];
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.md')) continue;
  const fm = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/)[1]);
  const slug = f.replace(/\.md$/, '');
  const deepWorthy = DEEP_RE.test(slug) || DEEP_RE.test(fm.title || '') || /vulnerab/i.test(fm.subject || '');
  const needs = !fm.written || (fm.depth !== 'deep' && deepWorthy);
  if (!needs) continue;
  rows.push({ slug, domain: fm.domain, order: fm.order ?? 9999, title: fm.title, written: !!fm.written, deepWorthy, target: deepWorthy ? 'deep' : 'standard' });
}
rows.sort((a, b) =>
  domRank(a.domain) - domRank(b.domain) ||
  (a.deepWorthy === b.deepWorthy ? 0 : a.deepWorthy ? -1 : 1) ||
  a.order - b.order);
const count = parseInt(process.argv[2] || '0', 10);
const out = count > 0 ? rows.slice(0, count) : rows;
for (const r of out) console.log(`${r.slug}\t${r.target}\t${r.written ? 'upgrade' : 'new'}\t${r.domain}\t${r.title}`);
const deep = rows.filter((r) => r.deepWorthy).length;
console.error(`${rows.length} topics queued (${deep} deep-dive, ${rows.length - deep} standard writeups).`);
