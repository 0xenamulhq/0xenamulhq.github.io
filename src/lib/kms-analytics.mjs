// Pure analytics for the dashboard. No DOM and no storage, so it can be tested in Node.
// Nothing here blends the four learning dimensions into one score.
import { addDays, dimensions } from './kms-learning.mjs';

const DONE = new Set(['understood', 'practically-completed', 'mastered']);
const ACTIVE = new Set(['reading', 'learning', 'practicing']);

export const isCompleted = (p) => !!p && (DONE.has(p.status) || (p.mastery ?? 0) >= 2);

/** Topics you are working on right now (status reading, learning or practising). */
export const currentTopics = (progress) => Object.entries(progress).filter(([, p]) => ACTIVE.has(p.status)).map(([id]) => id);
/** Topics you marked understood or higher by status. Mastery is reported separately. */
export const completedTopics = (progress) => Object.entries(progress).filter(([, p]) => DONE.has(p.status)).map(([id]) => id);

/**
 * Consecutive days with any activity. Today does not break the streak until the day is over:
 * if today has nothing yet, counting starts from yesterday.
 */
export function streak(days, today) {
  const active = (d) => {
    const v = days[d];
    return !!v && (v.events > 0 || v.minutes > 0);
  };
  let current = 0;
  let cursor = active(today) ? today : addDays(today, -1);
  while (active(cursor)) { current++; cursor = addDays(cursor, -1); }
  let longest = 0;
  let run = 0;
  let prev = null;
  for (const d of Object.keys(days).filter(active).sort()) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  return { current, longest };
}

/** Minutes you logged by hand in the 7 days ending today. Not measured automatically. */
export function weekMinutes(days, today) {
  let sum = 0;
  for (let i = 0; i < 7; i++) sum += days[addDays(today, -i)]?.minutes ?? 0;
  return sum;
}

/** Minutes per day for the last 7 days, oldest first, for a small bar chart. */
export function weekSeries(days, today) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = addDays(today, i - 6);
    return { date: d, minutes: days[d]?.minutes ?? 0, events: days[d]?.events ?? 0 };
  });
}

const IMPORTANCE = { core: 0, recommended: 1, optional: 2 };
const DIFF = { beginner: 0, intermediate: 1, advanced: 2, research: 3 };

/**
 * Suggest what to learn next within a path (a knowledge domain id) or everywhere ('').
 * A topic is a candidate when it is not yet understood. Candidates are ranked core first, then written pages,
 * then easier first, then curriculum order. If the best candidate has an unmet prerequisite, the first unmet
 * prerequisite is suggested instead, and the reason says so.
 * entries: [{ id, domain, importance, difficulty, order, prereqs: [id], written }]
 */
export function suggestNext(entries, progress, path = '') {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const scope = entries.filter((e) => !path || e.domain === path);
  const candidates = scope
    .filter((e) => !isCompleted(progress[e.id]))
    .sort(
      (a, b) =>
        (IMPORTANCE[a.importance] ?? 3) - (IMPORTANCE[b.importance] ?? 3) ||
        Number(b.written) - Number(a.written) ||
        (DIFF[a.difficulty] ?? 9) - (DIFF[b.difficulty] ?? 9) ||
        a.order - b.order ||
        a.id.localeCompare(b.id),
    );
  const top = candidates[0];
  if (!top) return null;
  // Walk down to a prerequisite you have not covered yet (guards against cycles).
  let pick = top;
  const seen = new Set();
  while (!seen.has(pick.id)) {
    seen.add(pick.id);
    const unmet = (pick.prereqs ?? []).map((id) => byId.get(id)).find((p) => p && !isCompleted(progress[p.id]) && !(progress[p.id]?.status && progress[p.id].status !== 'not-started'));
    if (!unmet) break;
    pick = unmet;
  }
  return { id: pick.id, forTopic: pick.id === top.id ? null : top.id, reason: pick.id === top.id ? 'Next in your path, ranked by importance, then difficulty.' : 'A prerequisite you have not started.' };
}

/** Subjects with the most weak topics, most first. */
export function weakestSubjects(weakIds, entries, limit = 5) {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const counts = new Map();
  for (const id of weakIds) {
    const e = byId.get(id);
    if (!e) continue;
    const key = `${e.domain}::${e.subject}`;
    counts.set(key, { domain: e.domain, subject: e.subject, count: (counts.get(key)?.count ?? 0) + 1 });
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.subject.localeCompare(b.subject)).slice(0, limit);
}

export { dimensions };
