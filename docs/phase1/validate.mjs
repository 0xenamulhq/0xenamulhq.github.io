// Run: node docs/phase1/validate.mjs
// Proves the draft model works: schemas, cross-references, duplicates, SRS rules, dimensions, search.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { domain, role, topic, command, lab, progressTopic, SRS_STEPS, STATUS } from './schema.mjs';
import { review, dueTopics, dimensions, search } from './logic.mjs';

const dir = dirname(fileURLToPath(import.meta.url));
const load = (n) => JSON.parse(readFileSync(join(dir, 'samples', `${n}.json`), 'utf8'));
let failed = 0;
const check = (ok, msg) => { if (!ok) { failed++; console.error('FAIL:', msg); } };
const parseAll = (schema, rows, name) => rows.map((r) => { const p = schema.safeParse(r); check(p.success, `${name} ${r.id}: ${p.success ? '' : p.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('; ')}`); return r; });

const domains = parseAll(domain, load('domains'), 'domain');
const roles = parseAll(role, load('roles'), 'role');
const topics = parseAll(topic, load('topics'), 'topic');
const commands = parseAll(command, load('commands'), 'command');
const labs = parseAll(lab, load('labs'), 'lab');

// Cross-references must resolve, and ids must be unique.
const ids = (rows) => new Set(rows.map((r) => r.id));
for (const [name, rows] of [['domain', domains], ['role', roles], ['topic', topics], ['command', commands], ['lab', labs]]) check(ids(rows).size === rows.length, `duplicate ${name} id`);
const D = ids(domains), R = ids(roles), T = ids(topics), C = ids(commands), L = ids(labs);
for (const r of roles) { check(D.has(r.domain), `role ${r.id}: unknown domain`); [...r.foundations, ...r.technical].forEach((t) => check(T.has(t), `role ${r.id}: unknown topic ${t}`)); r.related.forEach((x) => check(R.has(x), `role ${r.id}: unknown role ${x}`)); }
for (const t of topics) { check(D.has(t.domain), `topic ${t.id}: unknown domain`); t.prerequisites.forEach((x) => check(T.has(x), `topic ${t.id}: unknown prerequisite ${x}`)); t.related.forEach((x) => check(T.has(x), `topic ${t.id}: unknown related ${x}`)); t.commands.forEach((x) => check(C.has(x), `topic ${t.id}: unknown command ${x}`)); t.labs.forEach((x) => check(L.has(x), `topic ${t.id}: unknown lab ${x}`)); t.roles.forEach((x) => check(R.has(x), `topic ${t.id}: unknown role ${x}`)); }
for (const c of commands) { c.domains.forEach((x) => check(D.has(x), `command ${c.id}: unknown domain`)); c.related.forEach((x) => check(C.has(x), `command ${c.id}: unknown related ${x}`)); }
for (const l of labs) l.topics.forEach((x) => check(T.has(x), `lab ${l.id}: unknown topic ${x}`));
// Prerequisite cycles
const seen = new Map();
const visit = (id, path) => { if (path.includes(id)) { check(false, `prerequisite cycle: ${[...path, id].join(' -> ')}`); return; } if (seen.get(id)) return; seen.set(id, true); (topics.find((t) => t.id === id)?.prerequisites ?? []).forEach((p) => visit(p, [...path, id])); };
topics.forEach((t) => visit(t.id, []));

// Negative tests: the schema must reject bad data.
check(!topic.safeParse({ ...topics[0], references: [{ title: 'Bad', url: 'http://evil.example/x', kind: 'official' }] }).success, 'http reference accepted');
check(!topic.safeParse({ ...topics[0], references: [{ title: 'Blog', url: 'https://random-blog.example/post', kind: 'tutorial' }] }).success, 'off-allowlist host accepted');
check(!topic.safeParse({ ...topics[0], id: 'Bad ID!' }).success, 'bad id accepted');
check(!command.safeParse({ ...commands[0], verification: { status: 'verified' } }).success, 'verified without source accepted');
check(!lab.safeParse({ ...labs[0], authorizedEnvironmentOnly: false }).success, 'lab without authorisation flag accepted');
check(!progressTopic.safeParse({ status: 'wizard' }).success, 'bad status accepted');

// Spaced repetition: 1, 3, 7, 14, 30 days; easy up, difficult down, forgotten resets.
let s = review(undefined, 'easy', '2026-12-01'); check(s.step === 0 && s.due === '2026-12-02', `first review ${JSON.stringify(s)}`);
const walk = [];
for (let i = 0; i < 6; i++) { s = review({ srs: s }, 'easy', s.due); walk.push(s.step); }
check(walk.join() === '1,2,3,4,4,4', `easy walk ${walk}`);
check(SRS_STEPS.join() === '1,3,7,14,30', 'intervals');
check(review({ srs: { step: 3, due: 'x', last: 'x' } }, 'difficult', '2026-12-10').due === '2026-12-17', 'difficult -> 7 days');
check(review({ srs: { step: 4, due: 'x', last: 'x' } }, 'forgotten', '2026-12-10').due === '2026-12-11', 'forgotten -> 1 day');
check(dueTopics({ a: { srs: { due: '2026-12-02' } }, b: { srs: { due: '2026-12-09' } }, c: {} }, '2026-12-05').join() === 'a', 'due list');

// Dimensions are separate, not blended.
const d = dimensions(['a', 'b', 'c', 'd'], { a: { status: 'reading', mastery: 1 }, b: { status: 'understood', mastery: 2 }, c: { status: 'practically-completed', mastery: 3 }, d: { status: 'mastered', mastery: 4 } });
check(d.exposure.count === 4 && d.understanding.count === 3 && d.practical.count === 2 && d.independent.count === 1, `dimensions ${JSON.stringify(d)}`);
check(STATUS.length === 8, 'eight statuses');

// Search
const index = [...topics.map((t) => ({ type: 'topic', id: t.id, title: t.title, domain: t.domain, difficulty: t.difficulty, keywords: ['sqli'] })), ...commands.map((c) => ({ type: 'command', id: c.id, title: c.name, domain: c.domains[0], keywords: c.id === 'ss' ? ['sockets', 'ports'] : ['http'] }))];
check(search(index, 'sql inj')[0]?.id === 'sql-injection', 'search sql inj');
check(search(index, 'ports')[0]?.id === 'ss', 'search keyword');
check(search(index, '', { type: 'command' }).length === 2, 'type filter');
check(search(index, 'zzz').length === 0, 'no match');

if (failed) { console.error(`\n${failed} check(s) failed.`); process.exit(1); }
console.log(`Phase 1 model OK: ${domains.length} domains, ${roles.length} role, ${topics.length} topics, ${commands.length} commands, ${labs.length} lab; references, prerequisites, SRS, dimensions and search verified.`);
