// Tests for the revision, mastery and quiz rules.
import { review, dueTopics, upcomingTopics, weakTopics, dimensions, masteryDistribution, worstRating, shuffle, sanitizeProgress, addDays, SRS_STEPS } from '../src/lib/kms-learning.mjs';
let failed = 0;
const check = (name, ok) => { if (!ok) { failed++; console.error('FAIL', name); } };

check('SRS steps are 1,3,7,14,30', SRS_STEPS.join() === '1,3,7,14,30');
let s = review(undefined, 'easy', '2026-12-01');
check('first review is due in 1 day', s.srs.step === 0 && s.srs.due === '2026-12-02');
const walk = [];
for (let i = 0; i < 6; i++) { s = { ...s, ...review(s, 'easy', s.srs.due) }; walk.push(s.srs.step); }
check('easy climbs to the 30 day step and stays', walk.join() === '1,2,3,4,4,4');
check('difficult goes down one step (7 days)', review({ srs: { step: 3, due: 'x', last: 'x' } }, 'difficult', '2026-12-10').srs.due === '2026-12-17');
check('difficult never goes below step 0', review({ srs: { step: 0, due: 'x', last: 'x' } }, 'difficult', '2026-12-10').srs.step === 0);
const f = review({ srs: { step: 4, due: 'x', last: 'x' }, forgot: 1 }, 'forgotten', '2026-12-10');
check('forgotten resets to 1 day and counts', f.srs.due === '2026-12-11' && f.forgot === 2 && f.lastRating === 'forgotten');
check('month end rolls over', addDays('2026-12-31', 1) === '2027-01-01');
let threw = false; try { review({}, 'great', '2026-12-01'); } catch { threw = true; }
check('unknown rating is rejected', threw);

const prog = { a: { srs: { step: 0, due: '2026-12-02', last: '2026-12-01' } }, b: { srs: { step: 1, due: '2026-12-09', last: '2026-12-02' } }, c: {}, d: { srs: { step: 0, due: '2026-12-05', last: '2026-12-04' } } };
check('due list is oldest first', dueTopics(prog, '2026-12-05').join() === 'a,d');
check('upcoming window', upcomingTopics(prog, '2026-12-05', 7).join() === 'b');
check('weak topics', weakTopics({ x: { status: 'needs-revision' }, y: { forgot: 2 }, z: { lastRating: 'easy' }, w: { lastRating: 'difficult' } }).sort().join() === 'w,x,y');

const d = dimensions(['a', 'b', 'c', 'd'], { a: { status: 'reading', mastery: 1 }, b: { status: 'understood', mastery: 2 }, c: { status: 'practically-completed', mastery: 3 }, d: { status: 'mastered', mastery: 4 } });
check('four separate dimensions', d.exposure.count === 4 && d.understanding.count === 3 && d.practical.count === 2 && d.independent.count === 1);
check('checking a status alone does not raise mastery', dimensions(['a'], { a: { status: 'mastered' } }).understanding.count === 0);
check('mastery distribution', masteryDistribution({ a: { mastery: 1 }, b: { mastery: 1 }, c: { mastery: 4 }, d: {} }).join() === '1,2,0,0,1');
check('worst rating wins', worstRating(['easy', 'difficult']) === 'difficult' && worstRating(['easy', 'forgotten', 'difficult']) === 'forgotten' && worstRating(['easy']) === 'easy');
const sh = shuffle([1, 2, 3, 4, 5], () => 0.3);
check('shuffle keeps every item', [...sh].sort().join() === '1,2,3,4,5');

const clean = sanitizeProgress({
  'good-id': { fav: true, status: 'learning', mastery: 2, srs: { step: 1, due: '2026-12-05', last: '2026-12-02' }, forgot: 2, lastRating: 'easy', prac: [0, 2, 2, 99, -1, 'x'] },
  'Bad ID': { fav: true }, '__proto__': { fav: true },
  evil: { status: '<img onerror=1>', mastery: 9, srs: { step: 9, due: 'tomorrow', last: 'x' }, forgot: -3, lastRating: 'wow', prac: 'no' },
});
check('sanitise keeps good data', clean['good-id'].status === 'learning' && clean['good-id'].mastery === 2 && clean['good-id'].prac.join() === '0,2');
check('sanitise drops bad ids and values', !('Bad ID' in clean) && !Object.prototype.hasOwnProperty.call(clean, '__proto__') && !('evil' in clean));
check('sanitise ignores non-objects', Object.keys(sanitizeProgress('x')).length === 0 && Object.keys(sanitizeProgress([1])).length === 0);

if (failed) process.exit(1);
console.log('learning tests passed');

// ---------- labs ----------
{
  const { sanitizeLabs, labSummary, nextChallenge, LAB_STATUS } = await import('../src/lib/kms-learning.mjs');
  const ok = (c, m) => { if (!c) { console.error('FAIL:', m); process.exit(1); } };
  const clean = sanitizeLabs({
    'good-lab': { status: 'completed', steps: [2, 0, 0, 99, -1, 'x'], evidence: 'notes', completedOn: '2026-12-04', unguided: true },
    'half': { status: 'in-progress', unguided: true, completedOn: 'yesterday' },
    '../evil': { status: 'completed' },
    'bad-status': { status: 'hacked', evidence: 42 },
    'long': { evidence: 'x'.repeat(9000) },
  });
  ok(JSON.stringify(clean['good-lab'].steps) === '[0,2]', 'steps deduped, sorted and range-limited');
  ok(clean['good-lab'].unguided === true, 'unguided kept on completed lab');
  ok(!('unguided' in clean.half) && !('completedOn' in clean.half), 'unguided and bad date dropped on an unfinished lab');
  ok(!clean['../evil'], 'bad id dropped');
  ok(!clean['bad-status'], 'bad status and non-string evidence dropped');
  ok(clean.long.evidence.length === 5000, 'evidence capped at 5000');
  ok(Object.keys(sanitizeLabs('nope')).length === 0 && Object.keys(sanitizeLabs([1])).length === 0, 'non-object input gives empty');
  const states = { a: { status: 'completed', completedOn: '2026-01-02' }, b: { status: 'completed', completedOn: '2026-01-01', unguided: true }, c: { status: 'completed', completedOn: '2025-12-31' }, d: { steps: [1] }, e: { status: 'needs-retry' } };
  const sum = labSummary(['a', 'b', 'c', 'd', 'e', 'f'], states);
  ok(sum.total === 6 && sum.completed === 3 && sum.unguided === 1 && sum.started === 5 && sum.retry === 1, 'lab summary counts');
  ok(nextChallenge(['a', 'b', 'c'], states) === 'c', 'challenge is the oldest guided completion');
  ok(nextChallenge(['b', 'd'], states) === null, 'no challenge when none are guided-complete');
  ok(LAB_STATUS.length === 4, 'four lab statuses');
  console.log('lab tests passed');
}
