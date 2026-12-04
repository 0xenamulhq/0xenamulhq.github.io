// Tests for backup, restore, merge and encryption. Run: node scripts/test-backup.mjs
import {
  buildBundle, parseBundle, summarize, mergeData, cleanData, isEmptyData, encryptText, decryptText, isEncryptedText,
  sanitizeRev, sanitizeTrk, sanitizeRpt, sanitizeNotes, STORES, MAX_BACKUP_CHARS,
} from '../src/lib/kms-backup.mjs';

let n = 0;
const ok = (c, m) => { n++; if (!c) { console.error('FAIL:', m); process.exit(1); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`);
const rejects = async (fn, m) => { n++; try { await fn(); } catch { return; } console.error('FAIL: expected an error:', m); process.exit(1); };

const sample = {
  topics: { cookies: { status: 'learning', mastery: 2, srs: { step: 1, due: '2026-12-07', last: '2026-12-04' }, forgot: 1, lastRating: 'easy' } },
  notes: { cookies: 'HttpOnly hides it from scripts' },
  labs: { 'inspect-network-interfaces': { status: 'completed', completedOn: '2026-12-04', evidence: 'done', steps: [0, 1] } },
  plan: { path: 'b5-web-technologies-and-web-security', weeklyMinutes: 300, goals: [{ id: 'g1', text: 'Finish SQLi labs', done: false }] },
  activity: { days: { '2026-12-04': { minutes: 30, events: 4 } }, recent: [{ d: '2026-12-04', k: 'review', id: 'cookies' }] },
  commands: { curl: { on: '2026-12-04' } },
  recent: ['cookies'],
  rev: { nmap: { basic: true } },
  trk: { 'web-app-pentesting': { 'item-1': true } },
  rpt: { intro: 'Scope and rules of engagement text' },
};

// ---- round trip ----
const b = await buildBundle(sample, '2026-12-04');
ok(b.format === 'study-backup' && b.version === 3 && /^[0-9a-f]{64}$/.test(b.checksum), 'bundle header and checksum');
const p = await parseBundle(JSON.stringify(b));
ok(p.ok && p.source === 'v3' && p.checksum === 'ok', 'round trip parses with a good checksum');
eq(p.data, cleanData(sample), 'round trip keeps every store');
eq(p.present, STORES, 'all stores present');
eq(Object.values(summarize(sample)).every((x) => x > 0), true, 'summary counts every store');
ok(isEmptyData({}) && !isEmptyData(sample), 'emptiness check');

// ---- tamper / corruption ----
const edited = JSON.parse(JSON.stringify(b)); edited.data.notes.cookies = 'changed by hand';
const pe = await parseBundle(JSON.stringify(edited));
ok(pe.ok && pe.checksum === 'mismatch', 'hand-edited backup is flagged, not silently trusted');
const nochk = JSON.parse(JSON.stringify(b)); delete nochk.checksum;
ok((await parseBundle(JSON.stringify(nochk))).checksum === 'none', 'missing checksum reported');
ok(!(await parseBundle('not json')).ok, 'invalid JSON refused');
ok(!(await parseBundle('[1,2]')).ok && !(await parseBundle('{"format":"other"}')).ok, 'wrong shapes refused');
ok(!(await parseBundle(JSON.stringify({ ...b, version: 99 }))).ok, 'future version refused');
ok(!(await parseBundle('x'.repeat(MAX_BACKUP_CHARS + 1))).ok, 'oversized refused');

// ---- hostile content ----
const hostile = {
  format: 'study-backup', version: 3, exported: '2026-12-04',
  data: JSON.parse('{"topics":{"__proto__":{"status":"mastered"},"constructor":{"fav":true},"../x":{"fav":true},"ok-id":{"status":"hacked","mastery":99,"fav":true}},"notes":{"__proto__":"x","good":"<img src=x onerror=1>","bad id":"x"},"labs":{"a":{"status":"completed","evidence":42}},"plan":{"path":"../../etc","weeklyMinutes":-1,"goals":"nope"},"rev":{"nmap":{"basic":"yes","expert":true}},"rpt":{"Bad":"x","ok":"y"}}'),
};
const ph = await parseBundle(JSON.stringify(hostile));
ok(ph.ok, 'hostile file still parses');
ok(Object.getPrototypeOf(ph.data.topics) === Object.prototype && ({}).status === undefined && ({}).fav === undefined, 'prototype not polluted');
eq(Object.keys(ph.data.topics), ['ok-id'], 'only valid ids survive');
eq(ph.data.topics['ok-id'], { fav: true }, 'invalid status and mastery stripped');
eq(ph.data.notes, { good: '<img src=x onerror=1>' }, 'notes kept as inert text, bad ids dropped');
eq(ph.data.plan.path, '', 'bad path reset');
eq(ph.data.rev, { nmap: { expert: true } }, 'only literal true values kept');
eq(ph.data.rpt, { ok: 'y' }, 'bad report keys dropped');
eq(sanitizeNotes({ a: 'x'.repeat(9000) }).a.length, 5000, 'note length capped');
eq(sanitizeRpt({ a: 'x'.repeat(9000) }).a.length, 4000, 'report length capped');
eq(sanitizeRev('x'), {}, 'rev non-object'); eq(sanitizeTrk(null), {}, 'trk null');

// ---- older formats ----
const old2 = await parseBundle(JSON.stringify({ format: 'kms-v2', exported: '2026-12-01', topics: sample.topics, notes: sample.notes, recent: ['cookies'] }));
ok(old2.ok && old2.source === 'kms-v2', 'kms-v2 accepted');
eq(old2.present, ['topics', 'notes', 'recent'], 'only the stores the old file had are marked present');
const old1 = await parseBundle(JSON.stringify({ version: 1, rev: sample.rev, trk: sample.trk }));
ok(old1.ok && old1.source === 'progress-v1' && old1.present.join() === 'rev,trk', 'version 1 progress file accepted');

// ---- merge ----
const mine = cleanData({ topics: { cookies: { status: 'mastered', mastery: 4 } }, notes: { cookies: 'my note' }, plan: { goals: [{ id: 'g5', text: 'Finish SQLi labs', done: true }] }, activity: { days: { '2026-12-04': { minutes: 10, events: 9 } }, recent: [] }, rev: { nmap: { advanced: true } } });
const merged = mergeData(mine, sample);
eq(merged.topics.cookies.status, 'mastered', 'merge never overwrites what you have');
eq(merged.notes.cookies, 'my note', 'merge keeps my note');
eq(merged.labs['inspect-network-interfaces'].status, 'completed', 'merge adds missing labs');
eq(merged.plan.goals.length, 1, 'duplicate goal text not added twice');
eq(merged.activity.days['2026-12-04'], { minutes: 30, events: 9 }, 'activity takes the larger value per day');
eq(Object.keys(merged.rev.nmap).sort(), ['advanced', 'basic'], 'rev levels are unioned');
eq(merged.commands.curl.on, '2026-12-04', 'merge adds commands');
const merged2 = mergeData(mine, { ...sample, topics: { cookies: { status: 'reading' } } }, ['topics']);
eq(Object.keys(merged2.notes), ['cookies'], 'stores not present in the file are left alone');
let fullGoals = cleanData({ plan: { goals: Array.from({ length: 10 }, (_, i) => ({ id: `g${i + 1}`, text: `goal ${i}`, done: false })) } });
eq(mergeData(fullGoals, sample).plan.goals.length, 10, 'goal cap respected on merge');

// ---- encryption ----
const text = JSON.stringify(b);
const ITER = 100000; // low only to keep the test fast; the app uses 600000
const env = await encryptText(text, 'correct horse battery', ITER);
ok(isEncryptedText(env) && !env.includes('cookies') && !env.includes('HttpOnly'), 'ciphertext does not contain plaintext');
eq(await decryptText(env, 'correct horse battery'), text, 'decrypt round trip');
await rejects(() => decryptText(env, 'wrong passphrase!!'), 'wrong passphrase');
await rejects(() => decryptText(env, ''), 'empty passphrase');
const flip = JSON.parse(env); flip.data = flip.data.slice(0, 10) + (flip.data[10] === 'A' ? 'B' : 'A') + flip.data.slice(11);
await rejects(() => decryptText(JSON.stringify(flip), 'correct horse battery'), 'tampered ciphertext');
const hdr = JSON.parse(env); hdr.iterations = 150000;
await rejects(() => decryptText(JSON.stringify(hdr), 'correct horse battery'), 'changed iteration count (authenticated header)');
const huge = JSON.parse(env); huge.iterations = 5_000_000;
await rejects(() => decryptText(JSON.stringify(huge), 'x'), 'iteration count above the cap is refused before any work');
await rejects(() => decryptText(JSON.stringify({ ...JSON.parse(env), salt: 'AAAA' }), 'correct horse battery'), 'wrong salt length');
await rejects(() => decryptText('not json', 'x'), 'not json');
await rejects(() => encryptText('x', 'short'), 'short passphrase refused');
await rejects(() => encryptText('x', 'long enough passphrase', 10), 'low iteration count refused');
const env2 = await encryptText(text, 'correct horse battery', ITER);
ok(env !== env2 && JSON.parse(env).salt !== JSON.parse(env2).salt && JSON.parse(env).iv !== JSON.parse(env2).iv, 'fresh salt and IV each time');
ok(!isEncryptedText(text) && !isEncryptedText('nope'), 'plain files are not mistaken for encrypted ones');

console.log(`backup tests passed (${n} checks)`);
