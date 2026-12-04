// Checks the documented flags of "full" command entries against the tool's own manual or help text.
//   node scripts/verify-commands.mjs          report only
//   node scripts/verify-commands.mjs --write  mark passing entries as verified (needs the tools installed)
// A flag counts as found when it appears in `man <tool>` or in the help command listed in the entry's "check".
// This proves the flag exists in the installed version. It does not prove the example does what we say.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const write = process.argv.includes('--write');
const dir = 'src/content/commands';
const run = (argv) => {
  const r = spawnSync(argv[0], argv.slice(1), { encoding: 'utf8', timeout: 10000, env: { ...process.env, MANPAGER: 'cat', PAGER: 'cat', MANWIDTH: '200' } });
  return r.error ? '' : `${r.stdout ?? ''}\n${r.stderr ?? ''}`;
};
const exists = (c) => spawnSync('sh', ['-c', `command -v ${c}`]).status === 0;
const stripBackspaces = (s) => s.replace(/.\x08/g, '');
const flagTokens = (flag) => [...flag.matchAll(/(?:^|[\s,/])(--?[A-Za-z][A-Za-z0-9-]*)/g)].map((m) => m[1]);

let problems = 0, checked = 0, marked = 0, skipped = 0;
for (const f of readdirSync(dir).filter((x) => x.endsWith('.json'))) {
  const file = join(dir, f);
  const c = JSON.parse(readFileSync(file, 'utf8'));
  if (c.depth !== 'full' || !c.check) continue;
  const tool = c.check[0];
  if (!exists(tool)) { skipped++; console.log(`skip   ${f}: ${tool} is not installed here`); continue; }
  // "check" is the help command to run. Several commands can be joined with ";" elements.
  const cmds = [[]];
  for (const part of c.check) (part === ';' ? cmds.push([]) : cmds.at(-1).push(part));
  const helps = cmds.map((a) => (a.length > 1 ? a : [a[0], '--help']));
  const text = stripBackspaces(`${helps.map(run).join('\n')}\n${run(['man', tool])}`);
  const missing = c.flags.flatMap((fl) => flagTokens(fl.flag)).filter((t) => !text.includes(t));
  checked++;
  if (missing.length) {
    problems++;
    console.error(`FAIL   ${f}: not found in manual/help: ${[...new Set(missing)].join(' ')}`);
    continue;
  }
  if (write) {
    const ver = (run([tool, '--version']).split('\n').find(Boolean) ?? '').slice(0, 80) || `${tool} (installed version)`;
    c.verification = { status: 'verified', method: 'installed-help', tool: ver, checked: new Date().toISOString().slice(0, 10) };
    writeFileSync(file, JSON.stringify(c, null, 2) + '\n');
    marked++;
  }
}
console.log(`flag check: ${checked} checked, ${problems} failed, ${skipped} skipped${write ? `, ${marked} marked verified` : ''}`);
process.exit(problems ? 1 : 0);
