// Pure search ranking for the knowledge system. No DOM and no storage, so it can be tested in Node.
const split = (s) => s.toLowerCase().split(/[^a-z0-9+#.]+/).filter(Boolean);

/**
 * index entry: { type, id, title, domain, difficulty?, importance?, keywords?: string[], url }
 * filters: { type, domain, difficulty, importance, ids?: Set<string> (restrict to these ids, e.g. favourites) }
 * Every query word must match the start of a title word (10 points) or appear in the title or keywords (3 points).
 */
export function search(index, query, filters = {}) {
  const words = split(query);
  const active = words.length || filters.type || filters.domain || filters.difficulty || filters.importance || filters.ids;
  if (!active) return [];
  const out = [];
  for (const e of index) {
    if (filters.type && e.type !== filters.type) continue;
    if (filters.domain && e.domain !== filters.domain) continue;
    if (filters.difficulty && e.difficulty !== filters.difficulty) continue;
    if (filters.importance && e.importance !== filters.importance) continue;
    if (filters.ids && !filters.ids.has(`${e.type}:${e.id}`)) continue;
    const titleWords = split(e.title);
    const hay = `${e.title} ${(e.keywords ?? []).join(' ')}`.toLowerCase();
    let score = 0;
    let ok = true;
    for (const w of words) {
      if (titleWords.some((t) => t.startsWith(w))) score += 10;
      else if (hay.includes(w)) score += 3;
      else { ok = false; break; }
    }
    if (!ok) continue;
    if (words.length && e.title.toLowerCase() === query.trim().toLowerCase()) score += 20;
    if (e.importance === 'core') score += 1;
    out.push({ ...e, score });
  }
  return out.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
}
