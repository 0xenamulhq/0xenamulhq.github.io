import { getCollection } from 'astro:content';
import { showPrivate } from './access';

export type NoteCollection = 'writeups' | 'knowledge-base';

/**
 * The one place that decides which write-ups / notes a build may show.
 * Public build: published (draft: false) and visibility: public only.
 * Local admin view: everything, newest first. The hidden build is treated like the public one.
 */
export async function getVisible(name: NoteCollection) {
  const entries = await getCollection(name);
  return entries
    .filter((e) => showPrivate || (!e.data.draft && e.data.visibility === 'public'))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Label shown only in the admin view so you can tell what visitors will not see. */
export function statusOf(data: { draft: boolean; visibility: string }): string | null {
  if (!showPrivate) return null;
  if (data.draft) return 'Draft';
  if (data.visibility === 'private') return 'Private';
  return null;
}
