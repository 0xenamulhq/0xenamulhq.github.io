// Checks that every reference URL in written topics still answers. Run on your own machine: npm run check:links
// (The build sandbox may block outside sites, so this is a separate, optional check.)
import { readdirSync, readFileSync } from 'node:fs';
const urls = new Map();
for (const f of readdirSync('src/content/topics').filter((x) => x.endsWith('.md'))) {
  const m = readFileSync(`src/content/topics/${f}`, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const fm = JSON.parse(m[1]);
  for (const r of fm.references ?? []) urls.set(r.url, [...(urls.get(r.url) ?? []), f]);
}
let bad = 0;
const queue = [...urls.keys()];
async function worker() {
  while (queue.length) {
    const u = queue.shift();
    try {
      let res = await fetch(u, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (res.status === 405 || res.status === 403) res = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (!res.ok) { bad++; console.error(`FAIL ${res.status} ${u}  (${urls.get(u).join(', ')})`); }
    } catch (e) {
      bad++; console.error(`FAIL ${e.message} ${u}  (${urls.get(u).join(', ')})`);
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log(`${urls.size} reference links checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
