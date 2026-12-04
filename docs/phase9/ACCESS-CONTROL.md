# Phase 9: access control for the study workspace

## The situation

GitHub Pages serves static files to everyone. The workspace at `/0x71686c756d616e65/` is **unlisted, not protected**: the folder name is not a secret (it appears in links, browser history, referrers and any screen share), and a password check written in JavaScript protects nothing, because the files are already in the visitor's browser.

So the deployed copy is built to be safe when found: it contains public content only (no drafts, no private notes, no journal, no goals, checked on every build by `scripts/check-public.mjs`), and your progress lives in your browser rather than on the server. That is a sound design for "unlisted", and it is **not** private access.

Do not put any of the following in the repository or in any page served by GitHub Pages: passwords, API keys, client names or findings, real credentials, scan results from systems you do not own.

## What you can do, from least to most effort

### A. Keep the private workspace local (recommended default)

`npm run dev` builds the full admin view on your own computer, including drafts and private notes. Nothing leaves your machine. Back up with the Backup and storage page. Cost: none. Limit: only on that computer.

### B. Put a login in front of it (needed for private online access)

You need a host that checks identity before it serves files. Options (check each provider's current plans and limits, they change):

1. **Cloudflare Pages with Cloudflare Access.** As far as I know, Access has a free tier for a small number of users and can require a one-time email code or a GitHub login. The site is built by Cloudflare from a **private** GitHub repository.
2. **Netlify with a site-wide password or identity-aware access.** Usually a paid feature.
3. **GitHub Pages access control** needs an organisation on a paid GitHub plan. A private repository alone does not make a Pages site private on a free account.
4. **Your own small server** behind a reverse proxy that does authentication. More maintenance.

Outline for option 1 (steps may differ slightly as the dashboards change):

1. Make a **second, private** repository (or a private branch/fork) for the private build. Never publish a private build from the public repository.
2. In Cloudflare, create a Pages project from that repository. Build command: `npm run build:admin`. Output directory: `dist-admin`. This is the full admin build, which includes private content, so it must only ever be served behind a login.
3. In Zero Trust, add an Access application for the Pages domain and a policy that allows only your email address (or GitHub account). Test in a private window: you should see a login page, not the site.
4. Add response headers for the private site in `public/_headers` (Cloudflare and Netlify honour it; GitHub Pages does not). The existing file already sets `X-Frame-Options: DENY` and a strict CSP. Add `X-Robots-Tag: noindex` for the private site only.
5. Your progress is still stored per browser. Moving to a new domain starts empty: restore from a backup file on the Backup and storage page.
6. Remove the unlisted copy from the public deployment once the private one works: set `"dir": ""` in `hidden.config.json`.

This also solves finding 2 in STORAGE-AUDIT.md, because the private site gets its own origin, separate from `0xenamulhq.github.io`.

### C. Synchronising progress between devices

Browser storage does not sync. Until there is a server, use encrypted backups: export on one device, restore (merge mode) on the other. A server-side store would be needed for automatic sync, and it must sit behind real authentication before it holds any note.

## Checks that exist today

- `npm run verify` fails if the public build contains admin routes, private markers, inline scripts or inline event handlers, or if any hidden page lacks `noindex`, or if the public site mentions the hidden folder name.
- The hidden build never receives private content because it is left out at build time.

## Before you ever deploy a private build

- It is behind a login you tested in a private browser window.
- The repository is private.
- `dist-admin` is not committed.
- You have checked that the URL returns the login page when you are signed out.
