// Tests the search ranking against the real content (topics, roles, domains).
import { readdirSync, readFileSync } from 'node:fs';
import { search } from '../src/lib/kms-search.mjs';

const index = [];
for (const f of readdirSync('src/content/topics')) {
  const d = JSON.parse(readFileSync(`src/content/topics/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---/)[1]);
  index.push({ type: 'topic', id: f.slice(0, -3), title: d.title, domain: d.domain, difficulty: d.difficulty, importance: d.importance, keywords: [d.subject, ...d.subtopics.map((s) => s.title)] });
}
for (const f of readdirSync('src/content/roles')) {
  const d = JSON.parse(readFileSync(`src/content/roles/${f}`, 'utf8'));
  index.push({ type: 'role', id: f.slice(0, -5), title: d.title, domain: d.domain, keywords: d.tools ?? [] });
}
for (const f of readdirSync('src/content/commands')) {
  const d = JSON.parse(readFileSync(`src/content/commands/${f}`, 'utf8'));
  index.push({ type: 'command', id: f.slice(0, -5), title: d.name, domain: d.domains[0], keywords: [d.platform, d.what, ...(d.depth === 'full' ? d.flags.map((x) => x.flag) : [])] });
}
let failed = 0;
const check = (name, ok) => { if (!ok) { failed++; console.error('FAIL', name); } };
const top = (q, f) => search(index, q, f)[0];

check('exact title ranks first', top('kerberos')?.id === 'kerberos');
check('word prefix works', search(index, 'cross-site scr').some((r) => r.id === 'cross-site-scripting-xss'));
check('subtopic keyword finds parent', search(index, 'algorithm confusion').some((r) => r.id === 'jwt-vulnerabilities'));
check('type filter', search(index, 'security', { type: 'role' }).every((r) => r.type === 'role'));
check('difficulty filter', search(index, 'http', { difficulty: 'beginner' }).every((r) => r.difficulty === 'beginner'));
check('importance filter', search(index, '', { importance: 'optional' }).length > 0);
check('favourites restrict results', search(index, 'http', { ids: new Set(['topic:cookies']) }).every((r) => r.id === 'cookies'));
check('no query and no filter returns nothing', search(index, '').length === 0);
check('unmatched word returns nothing', search(index, 'zzzzqqq').length === 0);
check('role keyword (tool) found', search(index, 'splunk', { type: 'role' }).length > 0);
check('command found by name', top('nmap', { type: 'command' })?.id === 'nmap');
check('command found by flag', search(index, '--complement', { type: 'command' }).some((r) => r.id === 'cut'));
check('windows whoami is separate', search(index, 'whoami', { type: 'command' }).length === 2);
if (failed) process.exit(1);
console.log(`search tests passed (${index.length} entries)`);
