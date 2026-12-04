// Browser storage for the knowledge system (v2 keys). Everything is validated on read.
const TOPICS_KEY = 'portfolio:kms:topics:v2';
const NAV_KEY = 'portfolio:kms:nav:v2';
const ID = /^(?!constructor$)[a-z0-9][a-z0-9-]{0,79}$/;
const MAX_RECENT = 12;

import { addDays, review, sanitizeProgress, sanitizeLabs, sanitizePlan, sanitizeActivity, sanitizeCmds, addActivity, EVIDENCE_MAX, GOAL_MAX, GOAL_TEXT_MAX, STATUS, RATINGS } from '../lib/kms-learning.mjs';

export type Rating = 'easy' | 'difficult' | 'forgotten';
export type TopicState = {
  fav?: boolean;
  status?: string;
  mastery?: number;
  srs?: { step: number; due: string; last: string };
  forgot?: number;
  lastRating?: Rating;
  prac?: number[];
};
export type LabState = { status?: string; steps?: number[]; evidence?: string; completedOn?: string; unguided?: boolean };
export type LabMap = Record<string, LabState>;
export type TopicMap = Record<string, TopicState>;

export const KEYS = {
  topics: TOPICS_KEY,
  notes: 'portfolio:kms:notes:v2',
  nav: NAV_KEY,
  labs: 'portfolio:kms:labs:v1',
  plan: 'portfolio:kms:plan:v1',
  activity: 'portfolio:kms:activity:v1',
  commands: 'portfolio:kms:cmds:v1',
} as const;
export const readKey = (key: string) => read(key);
export const writeKey = (key: string, value: unknown) => write(key, value);

function read(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    /* storage can be blocked or full; the page still works */
    return false;
  }
}

export const today = () => new Date().toLocaleDateString('en-CA'); // local calendar day, YYYY-MM-DD

export function loadTopics(): TopicMap {
  return sanitizeProgress(read(TOPICS_KEY)) as TopicMap;
}
function saveTopics(all: TopicMap) {
  write(TOPICS_KEY, sanitizeProgress(all));
}
export function getTopic(id: string): TopicState {
  return loadTopics()[id] ?? {};
}
export function updateTopic(id: string, patch: Partial<TopicState>) {
  if (!ID.test(id)) return;
  const all = loadTopics();
  const before = all[id];
  const next: TopicState = { ...before, ...patch };
  all[id] = next;
  saveTopics(all);
  if (patch.status !== undefined && patch.status !== before?.status) logActivity('status', id);
  if (patch.mastery !== undefined && patch.mastery !== before?.mastery) logActivity('mastery', id);
}
export function setFav(id: string, on: boolean) {
  updateTopic(id, { fav: on ? true : undefined });
}
export const isFav = (id: string) => loadTopics()[id]?.fav === true;

/** Record a review: moves the next-review date and counts forgotten answers. */
export function rateTopic(id: string, rating: Rating): TopicState {
  const prev = getTopic(id);
  const r = review(prev, rating, today());
  const patch: Partial<TopicState> = { srs: r.srs, forgot: r.forgot, lastRating: r.lastRating as Rating };
  // A forgotten topic goes back to "needs revision" so it is visible in the weak list.
  if (rating === 'forgotten') patch.status = 'needs-revision';
  updateTopic(id, patch);
  logActivity('review', id);
  return { ...prev, ...patch };
}

export function setPractical(id: string, index: number, done: boolean) {
  const cur = new Set(getTopic(id).prac ?? []);
  if (done) cur.add(index);
  else cur.delete(index);
  updateTopic(id, { prac: [...cur].sort((a, b) => a - b) });
}

// ---- plan, activity and commands learned ----
const PLAN_KEY = 'portfolio:kms:plan:v1';
const ACT_KEY = 'portfolio:kms:activity:v1';
const CMD_KEY = 'portfolio:kms:cmds:v1';
export type Plan = { path: string; weeklyMinutes: number; goals: { id: string; text: string; done: boolean }[] };
export type Activity = { days: Record<string, { minutes: number; events: number }>; recent: { d: string; k: string; id: string }[] };

export const loadPlan = (): Plan => sanitizePlan(read(PLAN_KEY)) as Plan;
export function savePlan(plan: Plan) {
  write(PLAN_KEY, sanitizePlan(plan));
}
export function addGoal(text: string): boolean {
  const plan = loadPlan();
  const t = text.trim().slice(0, GOAL_TEXT_MAX);
  if (!t || plan.goals.length >= GOAL_MAX) return false;
  let gid = 'g' + Date.now() + Math.floor(Math.random() * 10);
  while (plan.goals.some((g) => g.id === gid)) gid = 'g' + Date.now() + Math.floor(Math.random() * 100);
  plan.goals.push({ id: gid, text: t, done: false });
  savePlan(plan);
  return true;
}
export function toggleGoal(id: string, done: boolean) {
  const plan = loadPlan();
  plan.goals = plan.goals.map((g) => (g.id === id ? { ...g, done } : g));
  savePlan(plan);
  if (done) logActivity('goal', '');
}
export function removeGoal(id: string) {
  const plan = loadPlan();
  plan.goals = plan.goals.filter((g) => g.id !== id);
  savePlan(plan);
}

export const loadActivity = (): Activity => sanitizeActivity(read(ACT_KEY)) as Activity;
/** Record that something was done today. Study minutes only come from logStudy, never from page views. */
export function logActivity(kind: string, id = '', minutes = 0) {
  write(ACT_KEY, addActivity(read(ACT_KEY), today(), kind, id, minutes));
}
export function logStudy(minutes: number): boolean {
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) return false;
  logActivity('study', '', minutes);
  return true;
}

export const loadCmds = (): Record<string, { on: string }> => sanitizeCmds(read(CMD_KEY));
export const isLearned = (id: string) => ID.test(id) && !!loadCmds()[id];
export function setLearned(id: string, on: boolean) {
  if (!ID.test(id)) return;
  const all = loadCmds();
  if (on) all[id] = { on: today() };
  else delete all[id];
  write(CMD_KEY, sanitizeCmds(all));
  if (on) logActivity('command', id);
}

// ---- practical labs ----
const LABS_KEY = 'portfolio:kms:labs:v1';
export function loadLabs(): LabMap {
  return sanitizeLabs(read(LABS_KEY));
}
export function getLab(id: string): LabState {
  return ID.test(id) ? (loadLabs()[id] ?? {}) : {};
}
export function updateLab(id: string, patch: Partial<LabState>) {
  if (!ID.test(id)) return;
  const all = loadLabs();
  const next: LabState = { ...(all[id] ?? {}), ...patch };
  if (typeof next.evidence === 'string') next.evidence = next.evidence.slice(0, EVIDENCE_MAX);
  if (next.status === 'completed' && !next.completedOn) next.completedOn = today();
  if (next.status !== 'completed') {
    delete next.unguided;
    delete next.completedOn;
  }
  const prevStatus = all[id]?.status;
  all[id] = next;
  write(LABS_KEY, sanitizeLabs(all));
  if (patch.status !== undefined && patch.status !== prevStatus) logActivity('lab', id);
}
export function setLabStep(id: string, index: number, done: boolean) {
  const cur = new Set(getLab(id).steps ?? []);
  if (done) cur.add(index);
  else cur.delete(index);
  const steps = [...cur].sort((a, b) => a - b);
  const patch: Partial<LabState> = { steps };
  if (done && !getLab(id).status) patch.status = 'in-progress';
  updateLab(id, patch);
  if (done) logActivity('lab', id);
}

// Backup, restore and encryption live in kms-backup-io.ts (format and rules in src/lib/kms-backup.mjs).
export { STATUS, RATINGS, addDays };

export function loadRecent(): string[] {
  const raw = read(NAV_KEY) as { recent?: unknown } | null;
  const list = Array.isArray(raw?.recent) ? raw!.recent : [];
  return list.filter((x): x is string => typeof x === 'string' && ID.test(x)).slice(0, MAX_RECENT);
}
export function pushRecent(id: string) {
  if (!ID.test(id)) return;
  const next = [id, ...loadRecent().filter((x) => x !== id)].slice(0, MAX_RECENT);
  write(NAV_KEY, { recent: next });
}

// ---- personal notes (browser only, plain text) ----
const NOTES_KEY = 'portfolio:kms:notes:v2';
export const NOTE_MAX = 5000;
export function loadNote(id: string): string {
  if (!ID.test(id)) return '';
  const raw = read(NOTES_KEY);
  const v = raw && typeof raw === 'object' ? (raw as Record<string, unknown>)[id] : '';
  return typeof v === 'string' ? v.slice(0, NOTE_MAX) : '';
}
export function saveNote(id: string, text: string) {
  if (!ID.test(id)) return;
  const raw = read(NOTES_KEY);
  const all: Record<string, string> = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (ID.test(k) && typeof v === 'string') all[k] = v.slice(0, NOTE_MAX);
  }
  const clean = text.slice(0, NOTE_MAX);
  if (clean.trim()) all[id] = clean;
  else delete all[id];
  write(NOTES_KEY, all);
}
