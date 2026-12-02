import { getCollection } from 'astro:content';

export const LEVELS = ['basic', 'intermediate', 'advanced', 'expert'] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_LABEL: Record<Level, string> = {
  basic: 'Basic',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  expert: 'Expert',
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Loads every tool and gives a helper that maps a chip label ("Burp Suite (Community & Pro)") to its tool. */
export async function loadTools() {
  const all = (await getCollection('tools')).sort((a, b) => a.data.name.localeCompare(b.data.name));
  const byLabel = new Map<string, (typeof all)[number]>();
  for (const tool of all) {
    for (const label of [tool.data.name, ...tool.data.aliases]) byLabel.set(norm(label), tool);
  }
  return {
    all,
    find: (label: string) => byLabel.get(norm(label)),
  };
}
