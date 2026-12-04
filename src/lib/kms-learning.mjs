// Learning rules for the knowledge system. Pure functions: no DOM, no storage, so they are easy to test.

export const STATUS = ['not-started', 'reading', 'learning', 'practicing', 'needs-revision', 'understood', 'practically-completed', 'mastered'];
export const STATUS_LABEL = {
  'not-started': 'Not started',
  reading: 'Reading',
  learning: 'Learning',
  practicing: 'Practicing',
  'needs-revision': 'Needs revision',
  understood: 'Understood',
  'practically-completed': 'Practically completed',
  mastered: 'Mastered',
};

// Mastery is separate from status. 0 means not rated yet.
export const MASTERY_LABEL = [
  'Not rated',
  'Level 1: Familiarity. I recognise the topic.',
  'Level 2: Understanding. I can explain it without notes.',
  'Level 3: Practical. I can apply it in a lab.',
  'Level 4: Independent. I can investigate unfamiliar problems and explain root causes.',
];

export const SRS_STEPS = [1, 3, 7, 14, 30]; // days between reviews
export const RATINGS = ['easy', 'difficult', 'forgotten'];

export const addDays = (iso, n) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/**
 * Leitner-style review.
 *   easy      -> one step up (the last step is 30 days)
 *   difficult -> one step down (never below 1 day)
 *   forgotten -> back to the first step (1 day)
 * The first review of a topic starts at the 1-day step whatever the rating, except "forgotten", which also restarts there.
 */
export function review(prev, rating, today) {
  const had = prev?.srs !== undefined;
  const step0 = prev?.srs?.step ?? 0;
  let step;
  if (rating === 'easy') step = had ? Math.min(step0 + 1, SRS_STEPS.length - 1) : 0;
  else if (rating === 'difficult') step = Math.max(step0 - 1, 0);
  else if (rating === 'forgotten') step = 0;
  else throw new Error(`unknown rating: ${rating}`);
  return {
    srs: { step, last: today, due: addDays(today, SRS_STEPS[step]) },
    forgot: (prev?.forgot ?? 0) + (rating === 'forgotten' ? 1 : 0),
    lastRating: rating,
  };
}

/** Topics whose review date has arrived, oldest first. */
export function dueTopics(progress, today) {
  return Object.entries(progress)
    .filter(([, p]) => p.srs && p.srs.due <= today)
    .sort((a, b) => a[1].srs.due.localeCompare(b[1].srs.due))
    .map(([id]) => id);
}

/** Topics reviewed in the next `days` days but not yet due. */
export function upcomingTopics(progress, today, days = 7) {
  const end = addDays(today, days);
  return Object.entries(progress)
    .filter(([, p]) => p.srs && p.srs.due > today && p.srs.due <= end)
    .sort((a, b) => a[1].srs.due.localeCompare(b[1].srs.due))
    .map(([id]) => id);
}

/** A topic is "weak" if it was forgotten twice or more, last rated forgotten or difficult, or marked needs-revision. */
export function weakTopics(progress) {
  return Object.entries(progress)
    .filter(([, p]) => p.status === 'needs-revision' || (p.forgot ?? 0) >= 2 || p.lastRating === 'forgotten' || p.lastRating === 'difficult')
    .sort((a, b) => (b[1].forgot ?? 0) - (a[1].forgot ?? 0))
    .map(([id]) => id);
}

/**
 * Four SEPARATE measures over a chosen scope, never blended into one percentage.
 *   exposure       any status other than not-started, or any mastery level, or a scheduled review
 *   understanding  mastery 2 or higher
 *   practical      mastery 3 or higher
 *   independent    mastery 4
 */
export function dimensions(scopeIds, progress) {
  const n = scopeIds.length || 1;
  const get = (id) => progress[id] ?? { status: 'not-started', mastery: 0 };
  const count = (fn) => scopeIds.filter((id) => fn(get(id))).length;
  const pct = (c) => Math.round((c / n) * 100);
  // Exposure also counts a topic you gave a mastery level or reviewed, so understanding can never exceed exposure.
  const e = count((p) => (p.status ?? 'not-started') !== 'not-started' || (p.mastery ?? 0) >= 1 || !!p.srs);
  const u = count((p) => (p.mastery ?? 0) >= 2);
  const pr = count((p) => (p.mastery ?? 0) >= 3);
  const i = count((p) => (p.mastery ?? 0) === 4);
  return { total: scopeIds.length, exposure: { count: e, pct: pct(e) }, understanding: { count: u, pct: pct(u) }, practical: { count: pr, pct: pct(pr) }, independent: { count: i, pct: pct(i) } };
}

/** How many tracked topics sit at each mastery level (0 to 4). */
export function masteryDistribution(progress) {
  const out = [0, 0, 0, 0, 0];
  for (const p of Object.values(progress)) out[Math.min(4, Math.max(0, p.mastery ?? 0))]++;
  return out;
}

/** Combine the ratings of several questions on one topic into one rating: the worst one counts. */
export function worstRating(ratings) {
  if (ratings.includes('forgotten')) return 'forgotten';
  if (ratings.includes('difficult')) return 'difficult';
  return 'easy';
}

/** Fisher-Yates shuffle with an injectable random function (for tests). */
export function shuffle(list, rand = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^(?!constructor$)[a-z0-9][a-z0-9-]{0,79}$/;
/** Clean untrusted stored or imported progress. Anything unexpected is dropped. */
export function sanitizeProgress(input) {
  const out = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  for (const [id, v] of Object.entries(input).slice(0, 3000)) {
    if (!ID.test(id) || !v || typeof v !== 'object') continue;
    const t = {};
    if (v.fav === true) t.fav = true;
    if (STATUS.includes(v.status) && v.status !== 'not-started') t.status = v.status;
    if (Number.isInteger(v.mastery) && v.mastery >= 1 && v.mastery <= 4) t.mastery = v.mastery;
    if (v.srs && Number.isInteger(v.srs.step) && v.srs.step >= 0 && v.srs.step < SRS_STEPS.length && ISO.test(v.srs.due) && ISO.test(v.srs.last)) {
      t.srs = { step: v.srs.step, due: v.srs.due, last: v.srs.last };
    }
    if (Number.isInteger(v.forgot) && v.forgot > 0) t.forgot = Math.min(v.forgot, 999);
    if (RATINGS.includes(v.lastRating)) t.lastRating = v.lastRating;
    if (Array.isArray(v.prac)) t.prac = [...new Set(v.prac.filter((n) => Number.isInteger(n) && n >= 0 && n < 20))].sort((a, b) => a - b);
    if (Object.keys(t).length) out[id] = t;
  }
  return out;
}

// ---------- practical labs ----------
export const LAB_STATUS = ['not-started', 'in-progress', 'completed', 'needs-retry'];
export const LAB_STATUS_LABEL = { 'not-started': 'Not started', 'in-progress': 'In progress', completed: 'Completed', 'needs-retry': 'Needs a retry' };
export const EVIDENCE_MAX = 5000;

/** Clean untrusted stored or imported lab progress. Anything unexpected is dropped. */
export function sanitizeLabs(input) {
  const out = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  for (const [id, v] of Object.entries(input).slice(0, 500)) {
    if (!ID.test(id) || !v || typeof v !== 'object') continue;
    const t = {};
    if (LAB_STATUS.includes(v.status) && v.status !== 'not-started') t.status = v.status;
    if (Array.isArray(v.steps)) t.steps = [...new Set(v.steps.filter((n) => Number.isInteger(n) && n >= 0 && n < 20))].sort((a, b) => a - b);
    if (typeof v.evidence === 'string' && v.evidence.trim()) t.evidence = v.evidence.slice(0, EVIDENCE_MAX);
    if (typeof v.completedOn === 'string' && ISO.test(v.completedOn)) t.completedOn = v.completedOn;
    // Only meaningful for a completed lab, and only your own claim.
    if (v.unguided === true && t.status === 'completed') t.unguided = true;
    if (t.steps && !t.steps.length) delete t.steps;
    if (Object.keys(t).length) out[id] = t;
  }
  return out;
}

/** Counts for a set of lab ids. "Unguided" means completed again without the steps, as you declared. */
export function labSummary(ids, states) {
  let started = 0, completed = 0, unguided = 0, retry = 0;
  for (const id of ids) {
    const s = states[id];
    if (!s) continue;
    if (s.status === 'completed') { completed++; started++; if (s.unguided) unguided++; }
    else if (s.status === 'in-progress' || (s.steps && s.steps.length)) started++;
    else if (s.status === 'needs-retry') { retry++; started++; }
  }
  return { total: ids.length, started, completed, unguided, retry };
}

/** Pick a lab to repeat without the steps: completed with the guide, not yet done unguided. Oldest first. */
export function nextChallenge(ids, states) {
  return ids
    .filter((id) => states[id]?.status === 'completed' && !states[id].unguided)
    .sort((a, b) => (states[a].completedOn ?? '').localeCompare(states[b].completedOn ?? ''))[0] ?? null;
}

// ---------- plan, activity and commands learned (Phase 8) ----------
export const ACTIVITY_KINDS = ['status', 'mastery', 'review', 'lab', 'command', 'study', 'goal'];
export const GOAL_MAX = 10;
export const GOAL_TEXT_MAX = 120;
export const MAX_RECENT_ACTIVITY = 40;
const DAYS_KEPT = 400;

/** The learner's chosen path, weekly target and goals. */
export function sanitizePlan(input) {
  const out = { path: '', weeklyMinutes: 600, goals: [] };
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  if (typeof input.path === 'string' && (input.path === '' || ID.test(input.path))) out.path = input.path;
  if (Number.isInteger(input.weeklyMinutes) && input.weeklyMinutes >= 30 && input.weeklyMinutes <= 80 * 60) out.weeklyMinutes = input.weeklyMinutes;
  if (Array.isArray(input.goals)) {
    for (const g of input.goals.slice(0, GOAL_MAX)) {
      if (!g || typeof g.text !== 'string' || !g.text.trim() || typeof g.id !== 'string' || !/^g\d{1,16}$/.test(g.id)) continue;
      out.goals.push({ id: g.id, text: g.text.trim().slice(0, GOAL_TEXT_MAX), done: g.done === true });
    }
  }
  return out;
}

/** { days: { 'YYYY-MM-DD': { minutes, events } }, recent: [{ d, k, id }] } */
export function sanitizeActivity(input) {
  const out = { days: {}, recent: [] };
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  if (input.days && typeof input.days === 'object' && !Array.isArray(input.days)) {
    for (const [d, v] of Object.entries(input.days).slice(0, 1000)) {
      if (!ISO.test(d) || !v || typeof v !== 'object') continue;
      const minutes = Number.isInteger(v.minutes) ? Math.min(Math.max(v.minutes, 0), 24 * 60) : 0;
      const events = Number.isInteger(v.events) ? Math.min(Math.max(v.events, 0), 9999) : 0;
      if (minutes || events) out.days[d] = { minutes, events };
    }
    const keep = Object.keys(out.days).sort().slice(-DAYS_KEPT);
    out.days = Object.fromEntries(keep.map((d) => [d, out.days[d]]));
  }
  if (Array.isArray(input.recent)) {
    for (const r of input.recent.slice(0, MAX_RECENT_ACTIVITY)) {
      if (r && ISO.test(r.d) && ACTIVITY_KINDS.includes(r.k) && typeof r.id === 'string' && (r.id === '' || ID.test(r.id))) out.recent.push({ d: r.d, k: r.k, id: r.id });
    }
  }
  return out;
}

/** Record one event. Same kind and id on the same day is only listed once, but still counts toward the day. */
export function addActivity(activity, today, kind, id = '', minutes = 0) {
  const a = sanitizeActivity(activity);
  const day = a.days[today] ?? { minutes: 0, events: 0 };
  day.events = Math.min(day.events + 1, 9999);
  day.minutes = Math.min(day.minutes + Math.max(0, Math.floor(minutes)), 24 * 60);
  a.days[today] = day;
  if (!a.recent.some((r) => r.d === today && r.k === kind && r.id === id)) a.recent.unshift({ d: today, k: kind, id });
  a.recent = a.recent.slice(0, MAX_RECENT_ACTIVITY);
  return sanitizeActivity(a);
}

/** Commands you marked as learned: { commandId: { on: 'YYYY-MM-DD' } } */
export function sanitizeCmds(input) {
  const out = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  for (const [id, v] of Object.entries(input).slice(0, 1000)) {
    if (ID.test(id) && v && typeof v === 'object' && ISO.test(v.on)) out[id] = { on: v.on };
  }
  return out;
}
