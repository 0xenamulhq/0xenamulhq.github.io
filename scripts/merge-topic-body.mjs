// Merge written topic bodies into existing topic files.
// Each batch file: a JSON object (additions to frontmatter), a line "---", then the Markdown body.
// Usage: node merge-batch.mjs <batchDir> <topicsDir> <date>
import fs from 'node:fs';
import path from 'node:path';

const [batchDir, topicsDir, date] = process.argv.slice(2);
const listMerge = ['prerequisites', 'alsoIn', 'related', 'commands', 'tools', 'roles', 'labs'];
let n = 0;
for (const f of fs.readdirSync(batchDir).filter((x) => x.endsWith('.md')).sort()) {
  const src = fs.readFileSync(path.join(batchDir, f), 'utf8');
  const cut = src.indexOf('\n---\n');
  if (cut < 0) throw new Error(`${f}: no --- separator`);
  const add = JSON.parse(src.slice(0, cut));
  const body = src.slice(cut + 5).trim() + '\n';
  const target = path.join(topicsDir, f);
  if (!fs.existsSync(target)) throw new Error(`${f}: topic does not exist`);
  const cur = fs.readFileSync(target, 'utf8');
  const m = cur.match(/^---\n([\s\S]*?)\n---\n?/);
  const fm = JSON.parse(m[1]);
  for (const [k, v] of Object.entries(add)) {
    if (listMerge.includes(k)) fm[k] = [...new Set([...(fm[k] || []), ...v])].filter((x) => x !== path.basename(f, '.md'));
    else fm[k] = v;
  }
  fm.written = true;
  fm.lastReviewed = date;
  fs.writeFileSync(target, `---\n${JSON.stringify(fm, null, 2)}\n---\n${body}`);
  n++;
}
console.log(`merged ${n} topics`);
