import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isAdmin } from '../../../lib/access';
import { listUnder } from '../../../lib/kms-body';

// Only exists in the admin and hidden builds. The public site has no /admin/data/ at all.
export function getStaticPaths() {
  return isAdmin ? [{ params: { file: 'search-index' } }, { params: { file: 'quiz' } }] : [];
}

const json = (data: unknown) => new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });

export const GET: APIRoute = async ({ params }) => {
  if (params.file === 'quiz') {
    // Revision questions and practical exercises come straight from the written topic pages, so they cannot drift.
    const written = (await getCollection('topics')).filter((t) => t.data.written);
    return json({
      topics: written.map((t) => ({
        id: t.id,
        title: t.data.title,
        domain: t.data.domain,
        questions: listUnder(t.body ?? '', 'Revision questions'),
        practical: listUnder(t.body ?? '', 'Practical exercises'),
      })),
    });
  }
  const [domains, roles, topics, tools, tracks, commands, labs] = await Promise.all([
    getCollection('domains'),
    getCollection('roles'),
    getCollection('topics'),
    getCollection('tools'),
    getCollection('tracks'),
    getCollection('commands'),
    getCollection('labs'),
  ]);
  const dTitle = new Map(domains.map((d) => [d.id, d.data.title]));
  const index = [
    ...domains.map((d) => ({
      type: d.data.kind === 'career' ? 'career-domain' : 'knowledge-domain',
      id: d.id,
      title: d.data.title,
      domain: d.id,
      keywords: [d.data.code],
      url: d.data.kind === 'career' ? `/admin/career/domain/${d.id}/` : `/admin/knowledge/${d.id}/`,
    })),
    ...roles.map((r) => ({
      type: 'role',
      id: r.id,
      title: r.data.title,
      domain: r.data.domain,
      keywords: r.data.status === 'detailed' ? r.data.tools : [],
      url: r.data.status === 'detailed' ? `/admin/career/role/${r.id}/` : `/admin/career/domain/${r.data.domain}/`,
    })),
    ...topics.map((t) => ({
      type: 'topic',
      id: t.id,
      title: t.data.title,
      domain: t.data.domain,
      difficulty: t.data.difficulty,
      importance: t.data.importance,
      subject: t.data.subject,
      order: t.data.order,
      prereqs: t.data.prerequisites,
      written: t.data.written,
      keywords: [t.data.subject, ...t.data.subtopics.map((s) => s.title), ...t.data.alsoIn.map((d) => dTitle.get(d) ?? '')],
      url: `/admin/topics/${t.id}/`,
    })),
    ...tools.map((t) => ({
      type: 'tool',
      id: t.id,
      title: t.data.name,
      domain: '',
      keywords: [...t.data.aliases, t.data.category],
      url: `/admin/tools/${t.id}/`,
    })),
    ...commands.map((c) => ({
      type: 'command',
      id: c.id,
      title: c.data.name,
      domain: c.data.domains[0],
      keywords: [
        c.data.platform,
        c.data.what,
        ...(c.data.depth === 'full' ? c.data.flags.map((f) => f.flag) : []),
      ],
      url: `/admin/commands/${c.id}/`,
    })),
    ...labs.map((l) => ({
      type: 'lab',
      id: l.id,
      title: l.data.title,
      domain: l.data.domain,
      difficulty: l.data.difficulty,
      keywords: [l.data.environment.name, ...l.data.commands, ...l.data.tools, ...l.data.topics],
      url: `/admin/labs/${l.id}/`,
    })),
    ...tracks.map((t) => ({ type: 'track', id: t.id, title: t.data.title, domain: '', keywords: [], url: `/explore/${t.id}/` })),
  ];
  const domainNames = Object.fromEntries(domains.map((d) => [d.id, d.data.title]));
  return json({ domains: domainNames, index });
};
