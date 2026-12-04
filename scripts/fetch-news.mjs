#!/usr/bin/env node
// Pulls headlines (title + link + source + date only) from security RSS/Atom feeds
// and writes src/data/news.json. Run locally with: npm run news
// The scheduled GitHub workflow runs it before every daily build.
//
// A broken feed never breaks anything: failures are logged and skipped, and if every
// feed fails the previous news.json is kept untouched.
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFeed } from './lib/feed.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const feeds = JSON.parse(readFileSync(join(root, 'scripts/feeds.json'), 'utf8'));
const OUT = join(root, 'src/data/news.json');

const TIMEOUT_MS = 15_000;
const MAX_BYTES = 3_000_000; // refuse oversized responses
const PER_FEED = 12;
const TOTAL = 80;

async function fetchText(url) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: ctl.signal,
      redirect: 'follow',
      headers: {
        'user-agent': 'portfolio-news-reader/1.0 (personal site, headlines only)',
        accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.5',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = await res.arrayBuffer();
    if (buf.byteLength > MAX_BYTES) throw new Error('response too large');
    return new TextDecoder().decode(buf);
  } finally {
    clearTimeout(timer);
  }
}

const results = await Promise.allSettled(
  feeds.map(async (feed) => {
    const xml = await fetchText(feed.url);
    return parseFeed(xml, feed.name, { max: PER_FEED });
  }),
);

const items = [];
results.forEach((r, i) => {
  if (r.status === 'fulfilled') {
    console.log(`ok     ${feeds[i].name} (${r.value.length})`);
    items.push(...r.value);
  } else {
    console.warn(`failed ${feeds[i].name}: ${r.reason?.message ?? r.reason}`);
  }
});

const seen = new Set();
const unique = items
  .filter((it) => (seen.has(it.url) ? false : (seen.add(it.url), true)))
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
  .slice(0, TOTAL);

if (unique.length === 0) {
  console.warn('No items fetched from any feed. Keeping the existing news.json.');
  process.exit(0);
}

mkdirSync(dirname(OUT), { recursive: true });
const tmp = `${OUT}.tmp`;
writeFileSync(tmp, JSON.stringify({ updated: new Date().toISOString(), items: unique }, null, 2) + '\n');
renameSync(tmp, OUT);
console.log(`Wrote ${unique.length} items to src/data/news.json`);
