// Pure functions for Phase 6/8 (spaced repetition, mastery dimensions, search ranking).
// No DOM, no storage, so they are easy to test.
import { SRS_STEPS } from './schema.mjs';

const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/**
 * Leitner-style review.
 *   easy      -> move up one step (max 30 days)
 *   difficult -> move down one step (min 1 day)
 *   forgotten -> back to step 0 (1 day)
 * First review of a topic starts at step 0.
 */
export function review(prev, rating, today) {
  const step0 = prev?.srs?.step ?? 0;
  let step;
  if (rating === 'easy') step = prev?.srs ? Math.min(step0 + 1, SRS_STEPS.length - 1) : 0;
  else if (rating === 'difficult') step = Math.max(step0 - 1, 0);
  else if (rating === 'forgotten') step = 0;
  else throw new Error(`unknown rating: ${rating}`);
  return { step, last: today, due: addDays(today, SRS_STEPS[step]) };
}

/** Topics whose review date has arrived, oldest first. */
export function dueTopics(progress, today) {
  return Object.entries(progress)
    .filter(([, p]) => p.srs && p.srs.due <= today)
    .sort((a, b) => a[1].srs.due.localeCompare(b[1].srs.due))
    .map(([id]) => id);
}

/**
 * Four SEPARATE measures over a chosen scope (one learning path), never blended into one percentage:
 *   exposure       any status other than not-started
 *   understanding  mastery >= 2
 *   practical      mastery >= 3
 *   independent    mastery  = 4
 */
export function dimensions(scopeIds, progress) {
  const n = scopeIds.length || 1;
  const count = (fn) => scopeIds.filter((id) => fn(progress[id] ?? { status: 'not-started', mastery: 0 })).length;
  const pct = (c) => Math.round((c / n) * 100);
  const e = count((p) => p.status !== 'not-started');
  const u = count((p) => p.mastery >= 2);
  const pr = count((p) => p.mastery >= 3);
  const i = count((p) => p.mastery === 4);
  return { total: scopeIds.length, exposure: { count: e, pct: pct(e) }, understanding: { count: u, pct: pct(u) }, practical: { count: pr, pct: pct(pr) }, independent: { count: i, pct: pct(i) } };
}

/** Tiny search: every query word must prefix-match a word; title hits score higher. */
export function search(index, query, filters = {}) {
  const words = query.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean);
  const out = [];
  for (const e of index) {
    if (filters.type && e.type !== filters.type) continue;
    if (filters.domain && e.domain !== filters.domain) continue;
    if (filters.difficulty && e.difficulty !== filters.difficulty) continue;
    const title = e.title.toLowerCase();
    const hay = `${title} ${(e.keywords ?? []).join(' ').toLowerCase()}`;
    let score = 0;
    let ok = true;
    for (const w of words) {
      if (title.split(/[^a-z0-9+#.]+/).some((t) => t.startsWith(w))) score += 10;
      else if (hay.includes(w)) score += 3;
      else { ok = false; break; }
    }
    if (ok && (words.length || filters.type || filters.domain)) out.push({ ...e, score });
  }
  return out.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}
