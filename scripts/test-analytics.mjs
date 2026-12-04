// Tests for the dashboard maths. Run: node scripts/test-analytics.mjs
import { streak, weekMinutes, weekSeries, suggestNext, weakestSubjects, currentTopics, completedTopics, isCompleted } from '../src/lib/kms-analytics.mjs';
import { sanitizePlan, sanitizeActivity, sanitizeCmds, addActivity, dimensions } from '../src/lib/kms-learning.mjs';

let n = 0;
const ok = (c, m) => { n++; if (!c) { console.error('FAIL:', m); process.exit(1); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: got ${JSON.stringify(a)}, expected ${JSON.stringify(b)}`);
const day = (events = 1, minutes = 0) => ({ events, minutes });

// streak
eq(streak({}, '2026-12-04'), { current: 0, longest: 0 }, 'empty streak');
eq(streak({ '2026-12-04': day() }, '2026-12-04').current, 1, 'today only');
eq(streak({ '2026-12-03': day(), '2026-12-02': day() }, '2026-12-04').current, 2, 'today empty does not break the streak');
eq(streak({ '2026-12-02': day(), '2026-12-01': day() }, '2026-12-04').current, 0, 'a full missed day breaks it');
eq(streak({ '2026-12-04': day(), '2026-12-03': day(), '2026-12-01': day(), '2026-11-30': day(), '2026-11-29': day() }, '2026-12-04'), { current: 2, longest: 3 }, 'gap and longest run');
eq(streak({ '2026-12-04': { events: 0, minutes: 0 } }, '2026-12-04').current, 0, 'zero day is not active');
eq(streak({ '2026-12-31': day(), '2027-01-01': day() }, '2027-01-01').current, 2, 'across a year boundary');
eq(streak({ '2026-02-28': day(), '2026-03-01': day() }, '2026-03-01').current, 2, 'across a month boundary');

// weekly minutes
const days = { '2026-12-04': day(1, 60), '2026-12-01': day(1, 30), '2026-11-28': day(1, 500), '2026-11-27': day(1, 999) };
eq(weekMinutes(days, '2026-12-04'), 590, '7 day window: today and 6 days back (11-28 counted), 7 days back (11-27) excluded');
eq(weekSeries(days, '2026-12-04').length, 7, 'series has 7 entries');
eq(weekSeries(days, '2026-12-04')[6], { date: '2026-12-04', minutes: 60, events: 1 }, 'series ends today');

// current / completed
const prog = { a: { status: 'reading' }, b: { status: 'practicing' }, c: { status: 'understood' }, d: { status: 'needs-revision' }, e: { mastery: 2 }, f: { status: 'mastered', mastery: 4 } };
eq(currentTopics(prog), ['a', 'b'], 'current topics');
eq(completedTopics(prog), ['c', 'f'], 'completed by status');
ok(isCompleted(prog.e) && !isCompleted(prog.d) && !isCompleted(undefined), 'isCompleted counts mastery 2 or an understood status');

// suggestNext
const E = (id, o = {}) => ({ id, domain: 'd1', importance: 'core', difficulty: 'beginner', order: 1, prereqs: [], written: false, subject: 'S', ...o });
const entries = [E('http', { order: 1 }), E('cookies', { order: 2, prereqs: ['http'], written: true }), E('csrf', { order: 3, prereqs: ['cookies'], difficulty: 'intermediate' }), E('other', { domain: 'd2', order: 0 }), E('opt', { importance: 'optional', order: 0 })];
eq(suggestNext(entries, {}, 'd1')?.id, 'http', 'written cookies ranks first but its prerequisite http is unmet, so http is suggested');
eq(suggestNext(entries, {}, 'd1')?.forTopic, 'cookies', 'records which topic it was for');
eq(suggestNext(entries, { http: { status: 'understood' } }, 'd1')?.id, 'cookies', 'after http, cookies');
eq(suggestNext(entries, { http: { status: 'reading' } }, 'd1')?.id, 'cookies', 'a started prerequisite does not block');
eq(suggestNext(entries, { http: { mastery: 2 }, cookies: { mastery: 2 } }, 'd1')?.id, 'csrf', 'next core topic');
eq(suggestNext(entries, { http: { mastery: 2 }, cookies: { mastery: 2 }, csrf: { mastery: 2 } }, 'd1')?.id, 'opt', 'optional topics come last');
eq(suggestNext(entries, { http: { mastery: 2 }, cookies: { mastery: 2 }, csrf: { mastery: 2 }, opt: { mastery: 2 } }, 'd1'), null, 'nothing left in the path');
eq(suggestNext(entries, {}, 'd2')?.id, 'other', 'path filter');
const cyc = [E('x', { prereqs: ['y'] }), E('y', { prereqs: ['x'] })];
ok(suggestNext(cyc, {}, '') !== null, 'prerequisite cycle does not hang');

// weakest subjects
const ents = [E('t1', { subject: 'HTTP' }), E('t2', { subject: 'HTTP' }), E('t3', { subject: 'DNS' }), E('t4', { subject: 'Zed' })];
eq(weakestSubjects(['t1', 't2', 't3', 'ghost'], ents).map((x) => [x.subject, x.count]), [['HTTP', 2], ['DNS', 1]], 'weakest subjects ranked, unknown ids ignored');
eq(weakestSubjects([], ents), [], 'no weak topics');

// dimensions stay separate
const dm = dimensions(['a', 'b', 'c', 'd'], { a: { status: 'reading' }, b: { mastery: 2, status: 'understood' }, c: { mastery: 3 }, d: { mastery: 4 } });
eq([dm.exposure.count, dm.understanding.count, dm.practical.count, dm.independent.count], [4, 3, 2, 1], 'dimensions counted separately; mastery implies exposure');

// sanitisers
const plan = sanitizePlan({ path: 'b5-web', weeklyMinutes: 5, goals: [{ id: 'g1', text: '  Finish SQLi labs ', done: true }, { id: '../x', text: 'bad' }, { id: 'g2', text: '' }, { id: 'g3', text: 'x'.repeat(500) }, ...Array.from({ length: 20 }, (_, i) => ({ id: `g${i + 10}`, text: 'g' }))] });
eq(plan.weeklyMinutes, 600, 'bad weekly target falls back to the default');
eq(plan.goals[0], { id: 'g1', text: 'Finish SQLi labs', done: true }, 'goal trimmed');
ok(plan.goals.length <= 10 && plan.goals.every((g) => g.text.length <= 120), 'goals capped in number and length');
eq(sanitizePlan({ goals: [{ id: 'g' + Date.now() + 7, text: 'real id format' }] }).goals.length, 1, 'ids created by the dashboard survive sanitising');
eq(sanitizePlan({ path: '../../x' }).path, '', 'bad path dropped');
eq(sanitizePlan('nope'), { path: '', weeklyMinutes: 600, goals: [] }, 'non-object plan');

let act = {};
act = addActivity(act, '2026-12-04', 'study', '', 45);
act = addActivity(act, '2026-12-04', 'review', 'cookies');
act = addActivity(act, '2026-12-04', 'review', 'cookies');
eq(act.days['2026-12-04'], { minutes: 45, events: 3 }, 'day totals');
eq(act.recent.length, 2, 'same kind, id and day listed once');
act = addActivity(act, '2026-12-04', 'study', '', 99999);
eq(act.days['2026-12-04'].minutes, 1440, 'minutes capped at a day');
const bad = sanitizeActivity({ days: { 'x': { events: 1 }, '2026-12-01': { events: -5, minutes: 'a' }, '2026-12-02': { events: 2 } }, recent: [{ d: '2026-12-02', k: 'hack', id: 'a' }, { d: '2026-12-02', k: 'lab', id: '../x' }, { d: '2026-12-02', k: 'lab', id: 'ok-lab' }] });
eq(Object.keys(bad.days), ['2026-12-02'], 'bad days dropped');
eq(bad.recent, [{ d: '2026-12-02', k: 'lab', id: 'ok-lab' }], 'bad recent entries dropped');
let many = {};
for (let i = 0; i < 60; i++) many = addActivity(many, '2026-12-04', 'lab', `lab-${i}`);
eq(many.recent.length, 40, 'recent list capped at 40');
eq(sanitizeCmds({ ls: { on: '2026-12-01' }, '../x': { on: '2026-12-01' }, cat: { on: 'bad' } }), { ls: { on: '2026-12-01' } }, 'commands sanitised');

console.log(`analytics tests passed (${n} checks)`);
