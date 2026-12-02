// Small, defensive RSS/Atom reader. It keeps ONLY: a plain-text title, an https link,
// the source name and a date. No HTML from a feed is ever kept or rendered.
import { XMLParser } from 'fast-xml-parser';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text',
  processEntities: true,
  isArray: (name) => name === 'item' || name === 'entry' || name === 'link',
});

const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const toArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

function textOf(value) {
  if (value == null) return '';
  if (isObject(value)) return textOf(value['#text']);
  return String(value);
}

/** Plain text only: decode a few entities, drop tags and control characters, collapse spaces, cap length. */
export function clean(value, max = 220) {
  return textOf(value)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

/** Accept http(s) only, upgrade to https, drop credentials. Returns '' for anything else. */
export function toHttps(value) {
  try {
    const u = new URL(String(value).trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    u.protocol = 'https:';
    u.username = '';
    u.password = '';
    return u.href;
  } catch {
    return '';
  }
}

function pickLink(entry) {
  const links = toArray(entry.link);
  for (const l of links) if (typeof l === 'string' && l.trim()) return l.trim();
  const objects = links.filter(isObject);
  const alt = objects.find((l) => !l['@_rel'] || l['@_rel'] === 'alternate') ?? objects[0];
  return alt ? (alt['@_href'] ?? textOf(alt)) : '';
}

export function parseFeed(xml, source, { max = 12 } = {}) {
  const doc = parser.parse(xml);
  const rows = [
    ...toArray(doc?.rss?.channel?.item),
    ...toArray(doc?.['rdf:RDF']?.item),
    ...toArray(doc?.feed?.entry),
  ];
  const items = [];
  for (const row of rows) {
    if (!isObject(row)) continue;
    const title = clean(row.title);
    const url = toHttps(pickLink(row));
    if (!title || !url) continue;
    const d = new Date(textOf(row.pubDate ?? row.published ?? row.updated ?? row['dc:date']));
    items.push({ title, url, source, date: Number.isNaN(d.valueOf()) ? null : d.toISOString() });
    if (items.length >= max) break;
  }
  return items;
}
