// Offline test for the feed parser: npm run test:news
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFeed } from './lib/feed.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const read = (name) => readFileSync(join(here, 'fixtures', name), 'utf8');

// RSS: CDATA + HTML in title, javascript: link dropped, http upgraded, credentials removed, missing date allowed.
const rss = parseFeed(read('rss.xml'), 'Sample RSS');
assert.equal(rss.length, 3, 'javascript: link item must be dropped');
assert.equal(rss[0].title, 'New zero-day exploited & patched');
assert.equal(rss[0].url, 'https://example.com/a');
assert.equal(rss[0].date, '2026-11-30T10:00:00.000Z');
assert.equal(rss[1].url, 'https://example.com/b?x=1', 'http must be upgraded and credentials removed');
assert.equal(rss[2].date, null);

// Atom: prefers rel="alternate", strips tags from html titles.
const atom = parseFeed(read('atom.xml'), 'Sample Atom');
assert.equal(atom.length, 2);
assert.equal(atom[0].url, 'https://example.com/post/1');
assert.equal(atom[1].title, 'Atom two');
assert.equal(atom[1].date, '2026-11-29T08:00:00.000Z');

// Garbage in, nothing out (and no crash).
assert.deepEqual(parseFeed('<html><body>not a feed</body></html>', 'x'), []);

console.log('feed parser tests passed');
