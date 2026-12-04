// Progress tracking for the admin view. Everything is stored in THIS browser's
// localStorage only (no server, no account). Use Export on the dashboard to back it up.
//
// Security notes: keys are validated against a strict pattern, values must be booleans,
// and imported JSON is parsed defensively. Nothing here is ever written into the page as HTML.

<<<<<<< HEAD
import { sanitizeRev as sanitizeRevShared, sanitizeTrk as sanitizeTrkShared } from '../lib/kms-backup.mjs';

=======
>>>>>>> 9b2ab8fad38a80a4ff47154df674011904fdb820
export const LEVELS = ['basic', 'intermediate', 'advanced', 'expert'] as const;
export type Level = (typeof LEVELS)[number];

export type RevMap = Record<string, Partial<Record<Level, boolean>>>;
export type TrkMap = Record<string, Record<string, boolean>>;

const REV_KEY = 'portfolio:rev:v1';
const TRK_KEY = 'portfolio:trk:v1';
<<<<<<< HEAD
const ID = /^(?!constructor$)[a-z0-9][a-z0-9-]{0,59}$/;
=======
const ID = /^[a-z0-9][a-z0-9-]{0,59}$/;
>>>>>>> 9b2ab8fad38a80a4ff47154df674011904fdb820
const MAX_ITEMS = 5000;

function readJson(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

<<<<<<< HEAD
// One implementation, shared with the backup code and covered by scripts/test-backup.mjs.
export const sanitizeRev = (input: unknown): RevMap => sanitizeRevShared(input) as RevMap;
export const sanitizeTrk = (input: unknown): TrkMap => sanitizeTrkShared(input) as TrkMap;
=======
export function sanitizeRev(input: unknown): RevMap {
  const out: RevMap = {};
  if (!isObject(input)) return out;
  for (const [tool, levels] of Object.entries(input)) {
    if (!ID.test(tool) || !isObject(levels)) continue;
    for (const lvl of LEVELS) {
      if (levels[lvl] === true) (out[tool] ??= {})[lvl] = true;
    }
  }
  return out;
}

export function sanitizeTrk(input: unknown): TrkMap {
  const out: TrkMap = {};
  if (!isObject(input)) return out;
  let count = 0;
  for (const [track, items] of Object.entries(input)) {
    if (!ID.test(track) || !isObject(items)) continue;
    for (const [item, done] of Object.entries(items)) {
      if (count++ > MAX_ITEMS) return out;
      if (ID.test(item) && done === true) (out[track] ??= {})[item] = true;
    }
  }
  return out;
}
>>>>>>> 9b2ab8fad38a80a4ff47154df674011904fdb820

export const loadRev = (): RevMap => sanitizeRev(readJson(REV_KEY));
export const loadTrk = (): TrkMap => sanitizeTrk(readJson(TRK_KEY));

export function setRev(tool: string, level: Level, on: boolean): void {
  if (!ID.test(tool) || !LEVELS.includes(level)) return;
  const map = loadRev();
  const entry = (map[tool] ??= {});
  if (on) entry[level] = true;
  else delete entry[level];
  writeJson(REV_KEY, map);
}

export function setTrk(track: string, item: string, on: boolean): void {
  if (!ID.test(track) || !ID.test(item)) return;
  const map = loadTrk();
  const entry = (map[track] ??= {});
  if (on) entry[item] = true;
  else delete entry[item];
  writeJson(TRK_KEY, map);
}

export function exportProgress(): string {
  return JSON.stringify({ version: 1, rev: loadRev(), trk: loadTrk() }, null, 2);
}

export function importProgress(text: string): { ok: boolean; message: string } {
  if (text.length > 500_000) return { ok: false, message: 'File is too large to be a progress backup.' };
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, message: 'That is not valid JSON.' };
  }
  if (!isObject(data) || data.version !== 1) return { ok: false, message: 'Not a progress backup (version 1).' };
  const rev = sanitizeRev(data.rev);
  const trk = sanitizeTrk(data.trk);
  const saved = writeJson(REV_KEY, rev) && writeJson(TRK_KEY, trk);
  return saved
    ? { ok: true, message: 'Progress restored.' }
    : { ok: false, message: 'Could not save to this browser (storage blocked?).' };
}
