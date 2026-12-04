import { getCollection } from 'astro:content';
import { z } from 'astro/zod';
import { showPrivate } from './access';

// Optional private/goals.json (gitignored). Missing file is fine.
const goalSchema = z.array(
  z.object({
    title: z.string().min(1).max(120),
    progress: z.number().min(0),
    target: z.number().positive().default(100),
    unit: z.string().max(12).default('%'),
    due: z.string().max(20).optional(),
  }),
);

const goalFiles = import.meta.glob('/private/goals.json', { eager: true, import: 'default' });

export function loadGoals() {
  const raw = showPrivate ? Object.values(goalFiles)[0] : undefined;
  if (raw === undefined) return { goals: [] as z.infer<typeof goalSchema>, error: null as string | null };
  const parsed = goalSchema.safeParse(raw);
  if (parsed.success) return { goals: parsed.data, error: null as string | null };
  return {
    goals: [] as z.infer<typeof goalSchema>,
    error: `private/goals.json has a problem: ${parsed.error.issues[0]?.message ?? 'invalid format'}`,
  };
}

const dayKey = (d: Date) => d.toISOString().slice(0, 10);

export async function loadJournal() {
  // Journal entries are only ever read in the local admin view.
  const raw = showPrivate ? await getCollection('journal') : [];
  const entries = raw.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const todayKey = new Date().toLocaleDateString('en-CA'); // local calendar day
  const days = new Set(entries.map((e) => dayKey(e.data.date)));

  // Streak: consecutive days with an entry, counting back from today (or yesterday if today is empty).
  let streak = 0;
  const cursor = new Date(`${todayKey}T00:00:00Z`);
  if (!days.has(todayKey)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  const weekStart = new Date(`${todayKey}T00:00:00Z`);
  weekStart.setUTCDate(weekStart.getUTCDate() - 6);
  const hoursTotal = entries.reduce((n, e) => n + e.data.hours, 0);
  const hoursWeek = entries.filter((e) => e.data.date >= weekStart).reduce((n, e) => n + e.data.hours, 0);

  return { entries, streak, hoursWeek, hoursTotal };
}
