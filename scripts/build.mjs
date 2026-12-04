#!/usr/bin/env node
// Builds the public site into dist/ and, when hidden.config.json names a directory,
// an unlisted copy of the admin interface into dist/<dir>/.
//
// The unlisted copy uses --mode hidden: admin UI, but only content that is already public.
// Drafts, private notes, the journal and goals are never included.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const astro = join(root, 'node_modules', 'astro', 'bin', 'astro.mjs');

export function hiddenDir() {
  let dir = '';
  try {
    dir = JSON.parse(readFileSync(join(root, 'hidden.config.json'), 'utf8')).dir ?? '';
  } catch {
    /* no config: no hidden copy */
  }
  if (process.env.HIDDEN_DIR !== undefined) dir = process.env.HIDDEN_DIR;
  dir = String(dir).trim();
  if (dir && !/^[A-Za-z0-9][A-Za-z0-9_-]{5,63}$/.test(dir)) {
    console.error('hidden.config.json: "dir" must be 6-64 letters, digits, "-" or "_" and start with a letter or digit.');
    process.exit(1);
  }
  return dir;
}

function run(args, env = {}) {
  const r = spawnSync(process.execPath, [astro, ...args], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  console.log('Building the public site...');
  run(['build']);

  const dir = hiddenDir();
  if (!dir) {
    console.log('No hidden directory configured: skipping the unlisted admin copy.');
  } else {
    console.log('Building the unlisted admin copy...');
    const basePublic = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
    run(['build', '--mode', 'hidden', '--outDir', join('dist', dir)], {
      HIDDEN_BUILD: '1',
      BASE_PATH: `${basePublic}/${dir}`,
    });
    // Files that only make sense at the site root.
    for (const name of ['_headers', 'robots.txt', '.well-known']) {
      const target = join(root, 'dist', dir, name);
      if (existsSync(target)) rmSync(target, { recursive: true, force: true });
    }
  }
}
