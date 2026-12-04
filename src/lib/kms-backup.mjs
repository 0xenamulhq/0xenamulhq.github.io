// Backup format, validation, merging and optional passphrase encryption. Pure functions: no DOM and no storage,
// so everything here is tested in Node (scripts/test-backup.mjs).
//
// Threat model for a backup file: it may be old, edited by hand, corrupted, or hostile. Every store is re-validated
// on the way in, ids must match a strict pattern, sizes are capped, and encrypted files are authenticated.
import { sanitizeProgress, sanitizeLabs, sanitizePlan, sanitizeActivity, sanitizeCmds, GOAL_MAX, MAX_RECENT_ACTIVITY } from './kms-learning.mjs';

export const BACKUP_FORMAT = 'study-backup';
export const BACKUP_VERSION = 3;
export const MAX_BACKUP_CHARS = 5_000_000;
export const STORES = ['topics', 'notes', 'labs', 'plan', 'activity', 'commands', 'recent', 'rev', 'trk', 'rpt'];
export const STORE_LABEL = {
  topics: 'Topic ratings, status and favourites',
  notes: 'Topic notes',
  labs: 'Lab progress and evidence',
  plan: 'Learning path, target and goals',
  activity: 'Activity log',
  commands: 'Commands marked learned',
  recent: 'Recently visited topics',
  rev: 'Revision hub levels',
  trk: 'Learning track ticks',
  rpt: 'Report builder saved sections',
};

const ID = /^(?!constructor$)[a-z0-9][a-z0-9-]{0,79}$/;
const ID60 = /^(?!constructor$)[a-z0-9][a-z0-9-]{0,59}$/;
const LEVELS = ['basic', 'intermediate', 'advanced', 'expert'];
const isObj = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

// ---- sanitisers for the older (Phase 1 to 5) stores ----
export function sanitizeRev(input) {
  const out = {};
  if (!isObj(input)) return out;
  for (const [tool, levels] of Object.entries(input)) {
    if (!ID60.test(tool) || !isObj(levels)) continue;
    for (const lvl of LEVELS) if (levels[lvl] === true) (out[tool] ??= {})[lvl] = true;
  }
  return out;
}
export function sanitizeTrk(input) {
  const out = {};
  if (!isObj(input)) return out;
  let count = 0;
  for (const [track, items] of Object.entries(input)) {
    if (!ID60.test(track) || !isObj(items)) continue;
    for (const [item, done] of Object.entries(items)) {
      if (count++ > 5000) return out;
      if (ID60.test(item) && done === true) (out[track] ??= {})[item] = true;
    }
  }
  return out;
}
export function sanitizeRpt(input) {
  const out = {};
  if (!isObj(input)) return out;
  for (const [k, v] of Object.entries(input).slice(0, 50)) if (/^[a-z]{1,12}$/.test(k) && typeof v === 'string') out[k] = v.slice(0, 4000);
  return out;
}
export function sanitizeNotes(input) {
  const out = {};
  if (!isObj(input)) return out;
  for (const [k, v] of Object.entries(input).slice(0, 3000)) if (ID.test(k) && typeof v === 'string' && v) out[k] = v.slice(0, 5000);
  return out;
}
export function sanitizeRecent(input) {
  return Array.isArray(input) ? input.filter((x) => typeof x === 'string' && ID.test(x)).slice(0, 12) : [];
}

const EMPTY = () => ({ topics: {}, notes: {}, labs: {}, plan: sanitizePlan(null), activity: sanitizeActivity(null), commands: {}, recent: [], rev: {}, trk: {}, rpt: {} });
const CLEAN = {
  topics: sanitizeProgress, notes: sanitizeNotes, labs: sanitizeLabs, plan: sanitizePlan, activity: sanitizeActivity,
  commands: sanitizeCmds, recent: sanitizeRecent, rev: sanitizeRev, trk: sanitizeTrk, rpt: sanitizeRpt,
};

/** Validate every store. Stores in `only` (default: all) are cleaned; the rest are left empty. */
export function cleanData(data, only = STORES) {
  const out = EMPTY();
  if (!isObj(data)) return out;
  for (const s of only) if (data[s] !== undefined) out[s] = CLEAN[s](data[s]);
  return out;
}

// ---- checksum ----
const canonical = (v) =>
  Array.isArray(v) ? `[${v.map(canonical).join(',')}]` : isObj(v) ? `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonical(v[k])}`).join(',')}}` : JSON.stringify(v);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
export async function checksum(data) {
  return hex(await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical(data))));
}

export async function buildBundle(data, exported) {
  const clean = cleanData(data);
  return { format: BACKUP_FORMAT, version: BACKUP_VERSION, exported, checksum: await checksum(clean), data: clean };
}

/**
 * Read a backup of any supported age. Returns { ok, source, present, data, checksum, exported } or { ok: false, message }.
 *   present  = which stores the file actually contained, so a restore never erases stores an older file did not have
 *   checksum = 'ok' | 'mismatch' | 'none' (older formats have none). A mismatch means the file was edited or damaged.
 */
export async function parseBundle(text) {
  if (typeof text !== 'string' || text.length > MAX_BACKUP_CHARS) return { ok: false, message: 'That file is too large to be a backup.' };
  let j;
  try {
    j = JSON.parse(text);
  } catch {
    return { ok: false, message: 'That is not valid JSON.' };
  }
  if (!isObj(j)) return { ok: false, message: 'This does not look like a backup from this workspace.' };
  if (j.format === BACKUP_FORMAT) {
    if (j.version !== BACKUP_VERSION || !isObj(j.data)) return { ok: false, message: `Unsupported backup version. This workspace reads version ${BACKUP_VERSION}.` };
    const present = STORES.filter((s) => j.data[s] !== undefined);
    const data = cleanData(j.data, present);
    const ok = typeof j.checksum === 'string' && j.checksum === (await checksum(cleanData(j.data)));
    return { ok: true, source: 'v3', present, data, checksum: typeof j.checksum === 'string' ? (ok ? 'ok' : 'mismatch') : 'none', exported: typeof j.exported === 'string' ? j.exported.slice(0, 10) : '' };
  }
  if (j.format === 'kms-v2') {
    const present = ['topics', 'notes', 'labs', 'plan', 'activity', 'recent'].filter((s) => j[s] !== undefined).concat(j.commands !== undefined ? ['commands'] : []);
    return { ok: true, source: 'kms-v2', present, data: cleanData(j, present), checksum: 'none', exported: typeof j.exported === 'string' ? j.exported.slice(0, 10) : '' };
  }
  if (j.version === 1 && (j.rev !== undefined || j.trk !== undefined)) {
    const present = ['rev', 'trk'].filter((s) => j[s] !== undefined);
    return { ok: true, source: 'progress-v1', present, data: cleanData(j, present), checksum: 'none', exported: '' };
  }
  return { ok: false, message: 'This does not look like a backup from this workspace.' };
}

/** Counts for the preview table. */
export function summarize(data) {
  const d = cleanData(data);
  return {
    topics: Object.keys(d.topics).length,
    notes: Object.keys(d.notes).length,
    labs: Object.keys(d.labs).length,
    plan: d.plan.goals.length,
    activity: Object.keys(d.activity.days).length,
    commands: Object.keys(d.commands).length,
    recent: d.recent.length,
    rev: Object.values(d.rev).reduce((n, l) => n + Object.keys(l).length, 0),
    trk: Object.values(d.trk).reduce((n, l) => n + Object.keys(l).length, 0),
    rpt: Object.keys(d.rpt).length,
  };
}
export const isEmptyData = (data) => Object.values(summarize(data)).every((n) => n === 0);

/** Merge incoming data into current data without ever overwriting something you already have. */
export function mergeData(current, incoming, present = STORES) {
  const a = cleanData(current);
  const b = cleanData(incoming, present);
  const addMissing = (x, y) => ({ ...y, ...x });
  const out = {
    topics: addMissing(a.topics, b.topics),
    notes: addMissing(a.notes, b.notes),
    labs: addMissing(a.labs, b.labs),
    commands: addMissing(a.commands, b.commands),
    rpt: addMissing(a.rpt, b.rpt),
    rev: structuredClone(a.rev),
    trk: structuredClone(a.trk),
    recent: [...new Set([...a.recent, ...b.recent])].slice(0, 12),
    plan: { ...a.plan, goals: [...a.plan.goals] },
    activity: { days: { ...a.activity.days }, recent: [] },
  };
  for (const [t, lv] of Object.entries(b.rev)) for (const l of Object.keys(lv)) (out.rev[t] ??= {})[l] = true;
  for (const [t, it] of Object.entries(b.trk)) for (const i of Object.keys(it)) (out.trk[t] ??= {})[i] = true;
  const have = new Set(out.plan.goals.map((g) => g.text.toLowerCase()));
  for (const g of b.plan.goals) {
    if (out.plan.goals.length >= GOAL_MAX) break;
    if (!have.has(g.text.toLowerCase())) { out.plan.goals.push({ ...g, id: `g${Date.now()}${out.plan.goals.length}` }); have.add(g.text.toLowerCase()); }
  }
  for (const [d, v] of Object.entries(b.activity.days)) {
    const c = out.activity.days[d];
    out.activity.days[d] = c ? { minutes: Math.max(c.minutes, v.minutes), events: Math.max(c.events, v.events) } : v;
  }
  const seen = new Set();
  for (const r of [...a.activity.recent, ...b.activity.recent].sort((x, y) => y.d.localeCompare(x.d))) {
    const k = `${r.d}|${r.k}|${r.id}`;
    if (!seen.has(k)) { seen.add(k); out.activity.recent.push(r); }
  }
  out.activity.recent = out.activity.recent.slice(0, MAX_RECENT_ACTIVITY);
  return cleanData(out);
}

// ---- optional passphrase encryption (WebCrypto) ----
export const ENC_FORMAT = 'study-backup-encrypted';
export const PBKDF2_ITERATIONS = 600_000; // OWASP guidance for PBKDF2-HMAC-SHA256
export const MIN_PASSPHRASE = 12;
const MIN_ITER = 100_000;
const MAX_ITER = 2_000_000; // a hostile file cannot make decryption run for minutes
const b64 = (u8) => btoa(String.fromCharCode(...u8));
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const enc = new TextEncoder();
const header = (iterations) => ({ format: ENC_FORMAT, version: 1, kdf: 'PBKDF2-SHA256', cipher: 'AES-256-GCM', iterations });
const aad = (h) => enc.encode(JSON.stringify([h.format, h.version, h.kdf, h.cipher, h.iterations]));
async function deriveKey(pass, salt, iterations) {
  const base = await globalThis.crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return globalThis.crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export function isEncryptedText(text) {
  try {
    return JSON.parse(text)?.format === ENC_FORMAT;
  } catch {
    return false;
  }
}

/** Encrypt text with a passphrase. The header is authenticated too, so changing the iteration count breaks decryption. */
export async function encryptText(plain, passphrase, iterations = PBKDF2_ITERATIONS) {
  if (typeof passphrase !== 'string' || passphrase.length < MIN_PASSPHRASE) throw new Error(`Use a passphrase of at least ${MIN_PASSPHRASE} characters.`);
  if (iterations < MIN_ITER || iterations > MAX_ITER) throw new Error('Unsupported iteration count.');
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const h = header(iterations);
  const key = await deriveKey(passphrase, salt, iterations);
  const ct = new Uint8Array(await globalThis.crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: aad(h) }, key, enc.encode(plain)));
  return JSON.stringify({ ...h, salt: b64(salt), iv: b64(iv), data: b64(ct) }, null, 2);
}

export async function decryptText(envelopeText, passphrase) {
  const bad = new Error('Could not decrypt. The passphrase is wrong or the file is damaged.');
  let j;
  try {
    j = JSON.parse(envelopeText);
  } catch {
    throw new Error('That is not a valid encrypted backup.');
  }
  if (!isObj(j) || j.format !== ENC_FORMAT || j.version !== 1 || j.kdf !== 'PBKDF2-SHA256' || j.cipher !== 'AES-256-GCM') throw new Error('That is not an encrypted backup from this workspace.');
  if (!Number.isInteger(j.iterations) || j.iterations < MIN_ITER || j.iterations > MAX_ITER) throw new Error('Unsupported iteration count in this file.');
  if (typeof j.salt !== 'string' || typeof j.iv !== 'string' || typeof j.data !== 'string' || j.data.length > MAX_BACKUP_CHARS * 2) throw new Error('That is not a valid encrypted backup.');
  let salt, iv, ct;
  try {
    salt = unb64(j.salt); iv = unb64(j.iv); ct = unb64(j.data);
  } catch {
    throw new Error('That is not a valid encrypted backup.');
  }
  if (salt.length !== 16 || iv.length !== 12) throw new Error('That is not a valid encrypted backup.');
  try {
    const key = await deriveKey(String(passphrase ?? ''), salt, j.iterations);
    const plain = await globalThis.crypto.subtle.decrypt({ name: 'AES-GCM', iv, additionalData: aad(header(j.iterations)) }, key, ct);
    return new TextDecoder().decode(plain);
  } catch {
    throw bad;
  }
}
