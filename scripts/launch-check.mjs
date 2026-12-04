// Lists the placeholders that only the site owner can fill in. Never fails the build.
import { readFileSync, existsSync } from 'node:fs';
const files = ['src/data/site.ts', 'src/data/projects.ts', 'src/data/certifications.ts', 'src/content/writeups/thm-domino.md'];
let n = 0;
for (const f of files) {
  if (!existsSync(f)) continue;
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/TODO|Mon YYYY|verifyUrl: ''|live: ''/.test(line)) { n++; console.log(`${f}:${i + 1}  ${line.trim().slice(0, 100)}`); }
  });
}
const pdf = existsSync('public/resume.pdf');
console.log(`\n${n} item(s) to fill in before you share the site with recruiters.`);
if (!pdf) console.log('public/resume.pdf is missing: add your resume.');
