# Security notes

## Privacy split
- `src/lib/access.ts` decides the view from the build mode. Public builds exclude admin pages and any draft or `visibility: private` note.
- `scripts/check-public.mjs` runs after every public build and in CI. It fails if admin pages, private titles, canary text, inline scripts, `javascript:` links or unsafe `target="_blank"` links appear.
- The test note `knowledge-base/private-note-example.md` contains a canary string the checker looks for.
- `private/` is gitignored. Run `git check-ignore -v private/goals.json` to confirm.

## Browser hardening
- Content Security Policy via `<meta>` in production builds and via `public/_headers` on Netlify. Scripts are same-origin only; there are no inline scripts.
- All external links use `rel="noopener noreferrer"` and pass through `safeUrl()` (http, https and relative only). Data files accept https URLs only.
- No `innerHTML` is used for user-controlled text. Report builder rows are created with DOM APIs.
- Admin progress is stored in localStorage on your machine only. Imported backups are parsed defensively and keys are validated.

## News feed
- `scripts/lib/feed.mjs` keeps only a plain-text title, an https link, the source name and a date. Size and time limits apply, and old data is kept if every feed fails.

## Supply chain
- `npm audit` runs in CI, Dependabot is configured, and the workflow uses a locked install (`npm ci`).

## Reporting a problem
Use the contact in `public/.well-known/security.txt` (replace the placeholder email).
