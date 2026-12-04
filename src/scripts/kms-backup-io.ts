// Browser side of backup and restore: reads and writes localStorage, and calls the pure code in lib/kms-backup.mjs.
import { buildBundle, parseBundle, cleanData, mergeData, summarize, isEmptyData, encryptText, decryptText, isEncryptedText, STORES } from '../lib/kms-backup.mjs';
import { KEYS, readKey, writeKey, today } from './kms-store';

const LEGACY = { rev: 'portfolio:rev:v1', trk: 'portfolio:trk:v1', rpt: 'portfolio:rpt:v1' } as const;
const SNAPSHOT_KEY = 'portfolio:kms:snapshot:v1';
const META_KEY = 'portfolio:kms:meta:v1';
export const OWNED_KEYS = [...Object.values(KEYS), ...Object.values(LEGACY), SNAPSHOT_KEY, META_KEY];
export { isEncryptedText, summarize, isEmptyData };

const KEY_FOR: Record<string, string> = {
  topics: KEYS.topics, notes: KEYS.notes, labs: KEYS.labs, plan: KEYS.plan, activity: KEYS.activity, commands: KEYS.commands,
  rev: LEGACY.rev, trk: LEGACY.trk, rpt: LEGACY.rpt,
};

/** Everything stored in this browser, validated, in the backup shape. */
export function collect(): any {
  const nav = readKey(KEYS.nav) as { recent?: unknown } | null;
  const raw: Record<string, unknown> = { recent: nav?.recent };
  for (const [store, key] of Object.entries(KEY_FOR)) raw[store] = readKey(key);
  return cleanData(raw);
}

export function hasData(): boolean {
  return !isEmptyData(collect());
}

function writeStores(data: any, present: string[]): boolean {
  let allOk = true;
  for (const s of present) {
    if (s === 'recent') allOk = writeKey(KEYS.nav, { recent: data.recent }) !== false && allOk;
    else if (KEY_FOR[s]) writeKey(KEY_FOR[s], data[s]);
  }
  return allOk;
}

// ---- last-backup bookkeeping ----
export type Meta = { lastExport?: string; kind?: 'plain' | 'encrypted' };
export function loadMeta(): Meta {
  const m = readKey(META_KEY) as Meta | null;
  const ok = m && typeof m.lastExport === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(m.lastExport);
  return ok ? { lastExport: m!.lastExport, kind: m!.kind === 'encrypted' ? 'encrypted' : 'plain' } : {};
}
export function daysSinceExport(): number | null {
  const m = loadMeta();
  if (!m.lastExport) return null;
  return Math.floor((Date.parse(today() + 'T00:00:00Z') - Date.parse(m.lastExport + 'T00:00:00Z')) / 86_400_000);
}
/** True when there is something worth saving and no backup in the last 14 days. */
export function backupDue(): boolean {
  if (!hasData()) return false;
  const d = daysSinceExport();
  return d === null || d >= 14;
}

// ---- export ----
export async function exportPlain(): Promise<string> {
  const text = JSON.stringify(await buildBundle(collect(), today()), null, 2);
  writeKey(META_KEY, { lastExport: today(), kind: 'plain' });
  return text;
}
export async function exportEncrypted(passphrase: string): Promise<string> {
  const text = JSON.stringify(await buildBundle(collect(), today()));
  const out = await encryptText(text, passphrase);
  writeKey(META_KEY, { lastExport: today(), kind: 'encrypted' });
  return out;
}

// ---- import ----
export type Preview = { ok: true; source: string; present: string[]; checksum: string; exported: string; incoming: any; current: any; data: any } | { ok: false; message: string };
/** Read a file's text (decrypting if needed) and describe what it holds, without changing anything. */
export async function previewImport(text: string, passphrase = ''): Promise<Preview | { needsPassphrase: true }> {
  let body = text;
  if (isEncryptedText(text)) {
    if (!passphrase) return { needsPassphrase: true };
    try {
      body = await decryptText(text, passphrase);
    } catch (e) {
      return { ok: false, message: (e as Error).message };
    }
  }
  const p = await parseBundle(body);
  if (!p.ok) return p as { ok: false; message: string };
  return { ok: true, source: p.source, present: p.present, checksum: p.checksum, exported: p.exported, incoming: summarize(p.data), current: summarize(collect()), data: p.data };
}

/** Apply a previewed import. Takes a snapshot first so it can be undone. */
export function applyImport(preview: Extract<Preview, { ok: true }>, mode: 'merge' | 'replace'): { ok: boolean; message: string; snapshot: boolean } {
  if (preview.present.length === 0) return { ok: false, message: 'The file contains nothing to import.', snapshot: false };
  const before = collect();
  let snapshot = false;
  if (!isEmptyData(before)) snapshot = writeKey(SNAPSHOT_KEY, { taken: today(), data: before }) !== false && !!readKey(SNAPSHOT_KEY);
  const result = mode === 'replace' ? preview.data : mergeData(before, preview.data, preview.present);
  const ok = writeStores(result, mode === 'replace' ? preview.present : [...STORES]);
  return {
    ok,
    snapshot,
    message: ok
      ? `${mode === 'merge' ? 'Merged' : 'Restored'} ${preview.present.length} stores.` + (snapshot ? ' A safety copy of what you had before is kept so you can undo.' : ' There was nothing to keep a safety copy of.')
      : 'Some data could not be saved. Browser storage may be full or blocked.',
  };
}

// ---- undo ----
export function snapshotInfo(): { taken: string } | null {
  const s = readKey(SNAPSHOT_KEY) as { taken?: string; data?: unknown } | null;
  return s && typeof s.taken === 'string' && s.data ? { taken: s.taken } : null;
}
export function undoImport(): boolean {
  const s = readKey(SNAPSHOT_KEY) as { data?: unknown } | null;
  if (!s?.data) return false;
  const data = cleanData(s.data);
  const ok = writeStores(data, [...STORES]);
  if (ok) {
    try { localStorage.removeItem(SNAPSHOT_KEY); } catch { /* ignore */ }
  }
  return ok;
}

// ---- inventory and health ----
export type KeyInfo = { key: string; chars: number; entries: number };
export function inventory(): KeyInfo[] {
  return OWNED_KEYS.map((key) => {
    let raw = '';
    try { raw = localStorage.getItem(key) ?? ''; } catch { /* blocked */ }
    let entries = 0;
    try {
      const v = raw ? JSON.parse(raw) : null;
      entries = Array.isArray(v) ? v.length : v && typeof v === 'object' ? Object.keys(v).length : 0;
    } catch { /* not JSON */ }
    return { key, chars: raw.length, entries };
  });
}
export async function storageHealth(): Promise<{ persisted: boolean | null; usage: number | null; quota: number | null }> {
  const s = navigator.storage;
  let persisted: boolean | null = null, usage: number | null = null, quota: number | null = null;
  try { persisted = s?.persisted ? await s.persisted() : null; } catch { /* ignore */ }
  try { const e = s?.estimate ? await s.estimate() : null; usage = e?.usage ?? null; quota = e?.quota ?? null; } catch { /* ignore */ }
  return { persisted, usage, quota };
}
export async function requestPersistence(): Promise<boolean> {
  try { return (await navigator.storage?.persist?.()) === true; } catch { return false; }
}
/** Remove everything this workspace stores in this browser. */
export function wipeAll() {
  for (const k of OWNED_KEYS) {
    try { localStorage.removeItem(k); } catch { /* ignore */ }
  }
}
