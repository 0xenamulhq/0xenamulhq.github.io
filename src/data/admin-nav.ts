// How the study workspace is organised. Every admin page belongs to exactly one group.
// Used by the admin bar (top menu) and the workspace map on the dashboard.
// Nothing is removed here: this only decides where each existing page is listed.

export interface AdminLink {
  label: string;
  href: string;
  what: string; // one line: what the page is for
}

export interface AdminGroup {
  id: string;
  label: string;
  question: string; // the question this group answers
  links: AdminLink[];
}

export const adminGroups: AdminGroup[] = [
  {
    id: 'today',
    label: 'Today',
    question: 'What should I do now?',
    links: [
      { label: 'Dashboard', href: '/admin/', what: 'Current path, next topic, revision due, goals, study time.' },
      { label: 'Roadmap', href: '/admin/roadmap/', what: 'Your 6-8 month web-app-pentest plan, lab by lab.' },
      { label: 'Search', href: '/admin/search/', what: 'Find any topic, command, role or lab across the workspace.' },
    ],
  },
  {
    id: 'learn',
    label: 'Learn',
    question: 'What exists, and how does it work?',
    links: [
      { label: 'Career map', href: '/admin/career/', what: '12 domains and 101 roles: what each job does and needs.' },
      { label: 'Knowledge map', href: '/admin/knowledge/', what: '22 domains and 554 topics, with full topic pages.' },
      { label: 'Command library', href: '/admin/commands/', what: '300 commands with syntax, flags and examples.' },
      { label: 'Explore tracks', href: '/explore/', what: 'Six guided learning tracks from basics to practice.' },
      { label: 'Resources', href: '/resources/', what: 'Courses, labs, references and security news.' },
    ],
  },
  {
    id: 'practice',
    label: 'Practice',
    question: 'Can I actually do it, and do I still remember it?',
    links: [
      { label: 'Labs', href: '/admin/labs/', what: 'Hands-on exercises with steps, evidence and challenge mode.' },
      { label: 'Chaining playbook', href: '/admin/chaining/', what: 'Turn single bugs into real impact: method, chains, real reports.' },
      { label: 'Study revision', href: '/admin/revision/', what: 'Spaced repetition and quizzes for knowledge-map topics.' },
      { label: 'Revision hub', href: '/admin/tools/', what: 'Tools at four levels (Basic to Expert) with interview questions.' },
      { label: 'Tracker', href: '/admin/tracker/', what: 'Journal, goals and study hours (local copy only).' },
    ],
  },
  {
    id: 'write',
    label: 'Write',
    question: 'How do I turn practice into proof?',
    links: [
      { label: 'Write-up guide', href: '/admin/guide/', what: 'How to write a lab write-up or five-part note.' },
      { label: 'Report builder', href: '/admin/reports/', what: 'Build a pentest finding or report from a template.' },
      { label: 'Write-ups', href: '/writeups/', what: 'Published lab and CTF write-ups (public).' },
      { label: 'Knowledge base', href: '/knowledge-base/', what: 'Published mechanism and chaining notes (public).' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    question: 'Is my progress safe?',
    links: [
      { label: 'Backup', href: '/admin/storage/', what: 'One backup for all progress, encryption, restore and undo.' },
    ],
  },
];

// Which group a path belongs to, for highlighting the current group in the menu.
export function groupForPath(path: string, base: string): string | null {
  const rel = '/' + path.slice(base.length).replace(/^\/+/, '');
  if (rel.startsWith('/admin/topics/')) return 'learn'; // topic pages belong to the knowledge map
  let best: { id: string; len: number } | null = null;
  for (const g of adminGroups) {
    for (const l of g.links) {
      const match = l.href === '/admin/' ? rel === '/admin/' || rel === '/admin' : rel.startsWith(l.href);
      if (match && (!best || l.href.length > best.len)) best = { id: g.id, len: l.href.length };
    }
  }
  return best?.id ?? null;
}
