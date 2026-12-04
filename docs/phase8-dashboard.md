# Phase 8: dashboard and analytics

The existing dashboard (revision hub levels, write-ups, notes, learning tracks, v1 backup box) is unchanged and sits below a new "Learning overview" block.

New pure logic: `src/lib/kms-analytics.mjs` (streak, weekly minutes, next-topic suggestion, weakest subjects). Tests: `npm run test:analytics`.

New browser keys: `portfolio:kms:plan:v1` (path, weekly target, up to 10 goals), `portfolio:kms:activity:v1` (per-day counts and minutes, last 40 events, 400 days kept), `portfolio:kms:cmds:v1` (commands marked learned). All sanitised on read and import, and included in the Study revision export.

Rules: study hours are only what is logged by hand. Streak counts any day with a rating, status or mastery change, lab action, command marked learned, goal completed or time logged; today does not break a streak until the day ends. Exposure counts any topic with a status, a mastery level or a review, so understanding can never exceed exposure. There is no overall percentage. The suggested next topic ranks by importance, written pages, difficulty, curriculum order, and falls back to an unmet prerequisite.
