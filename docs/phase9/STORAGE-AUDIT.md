# Phase 9: storage, backup and restore audit

Date: 2026-12-04. Scope: everything this workspace keeps in the browser, and how it is backed up and restored.

## What is stored (all in localStorage, this browser only)

| Key | Holds | Sensitive? |
|---|---|---|
| `portfolio:kms:topics:v2` | status, mastery, review schedule, favourites | low |
| `portfolio:kms:notes:v2` | your topic notes (max 5000 characters each) | **medium to high: free text** |
| `portfolio:kms:nav:v2` | recently visited topics | low |
| `portfolio:kms:labs:v1` | lab progress and evidence (max 5000 characters each) | **medium to high: free text** |
| `portfolio:kms:plan:v1` | path, weekly target, goals | low |
| `portfolio:kms:activity:v1` | per-day counts, logged minutes, last 40 events | low |
| `portfolio:kms:cmds:v1` | commands marked learned | low |
| `portfolio:rev:v1`, `portfolio:trk:v1` | revision hub levels, learning track ticks | low |
| `portfolio:rpt:v1` | report builder saved boilerplate sections (max 4000 characters each) | **medium: may contain report wording** |
| `portfolio:kms:snapshot:v1` | safety copy taken before a restore | same as above |
| `portfolio:kms:meta:v1` | date of the last export | none |

No cookies, no sessionStorage, no IndexedDB, no network calls carry this data. The Backup and storage page lists these keys with live sizes.

## Findings

| # | Finding | Severity | Status |
|---|---|---|---|
| 1 | No authentication. The admin copy is unlisted only. | High if you treat it as private | **Not fixable inside a static site.** See ACCESS-CONTROL.md. Only public content is in the hidden build, and the page now says so. |
| 2 | One browser origin per account: all GitHub Pages sites under `0xenamulhq.github.io` share localStorage, so any other project page there could read these keys. | Medium | Open. Host nothing untrusted on that account's Pages, or move the workspace to its own origin (custom domain or Cloudflare Pages). |
| 3 | A script injected into the site (XSS) could read every key. | Medium | Mitigated: strict CSP (`script-src 'self'`, no inline scripts or handlers, enforced by `check-public`), all stored text rendered with `textContent` or inert form fields, all reads validated. CSP is delivered by a meta tag on GitHub Pages (response headers such as `_headers` are ignored there). |
| 4 | Plain backups contain notes and lab evidence in clear text. | Medium | **Fixed (optional):** encrypted backup with a passphrase. Plain download now carries a warning. |
| 5 | Backups had no integrity check and several incompatible formats (v1 progress, `kms-v2`, report builder not covered at all). | Medium | **Fixed:** one `study-backup` v3 format with a SHA-256 checksum, covering all stores. Older files are still accepted. |
| 6 | Restore overwrote data with no preview and no undo. | Medium | **Fixed:** preview with counts, merge or replace, a safety copy, and Undo. An import that is all-invalid changes nothing. |
| 7 | A hostile or hand-edited backup could inject odd keys or values. | Medium | **Fixed and tested:** every store is re-validated, ids must match a strict pattern, `constructor` and `__proto__` are rejected, sizes are capped. |
| 8 | No reminder to back up; browser may evict storage. | Medium | **Fixed:** banner on the dashboard after 14 days without a backup (or never), a persistent-storage request button, and a usage display. |
| 9 | No way to wipe stored data. | Low | **Fixed:** Delete everything button with a typed confirmation. |
| 10 | Report builder data was outside every backup. | Low | **Fixed:** included. |
| 11 | `X-Frame-Options` and `frame-ancestors` cannot be set by a meta tag, so on GitHub Pages the pages can be framed. | Low | Open on GitHub Pages. Works on Cloudflare Pages or Netlify through `public/_headers`. |
| 12 | localStorage itself is not encrypted: someone using this browser profile can read it. | Low to medium | Open by design. Use a separate browser profile and a locked device. |

## Backup format

`study-backup` version 3: `{ format, version, exported, checksum, data: { topics, notes, labs, plan, activity, commands, recent, rev, trk, rpt } }`. The checksum is SHA-256 of the canonical (key-sorted) JSON of `data`, so it detects damage and edits, not malicious replacement (anyone can recompute it). Integrity against an attacker needs the encrypted format.

Encrypted backup: `study-backup-encrypted` version 1. AES-256-GCM, key from PBKDF2-HMAC-SHA256 with 600,000 iterations and a random 16-byte salt, random 12-byte IV, header fields authenticated as additional data. Passphrase of at least 12 characters, never stored. On restore, iteration counts outside 100,000 to 2,000,000 are refused before any work is done. A forgotten passphrase cannot be recovered.

Restore rules: a file only replaces the stores it contains. Merge mode never overwrites anything already present (goals deduplicated by text, activity takes the larger value per day, levels and ticks are unioned). Replace mode uses the file's version of each store it contains. A safety copy of the previous state is written first (if storage allows) and Undo restores it.

## Still to do by hand

- Keep backups out of the repository and out of public cloud folders.
- Decide where the real private copy lives (see ACCESS-CONTROL.md).
- Run `npm run check:links` on your machine to check reference links.
