# Cybersecurity Portfolio (Astro + Tailwind CSS)

One codebase, two views:

- **Public view**: what recruiters see. Portfolio, skills, methodology, projects, write-ups, knowledge base, Explore tracks, Resources.
- **Admin view**: only on your own computer. Adds the revision hub (4 levels per tool), report builder, tracker, dashboard and write-up guide, plus drafts and private notes.

Admin content is left out of the public build at build time. A browser password on a static site protects nothing, so there is none.

## Quick start (Windows, macOS, Linux)

```bash
npm ci
npm run dev           # admin view at http://localhost:4321 (everything visible)
npm run dev:public    # public view: exactly what visitors will see
npm run build         # public build into dist/ (this is what you publish)
npm run build:admin   # admin build into dist-admin/ (never publish this)
npm run verify        # news parser test + public build + leak check
```

## Daily jobs

```bash
npm run new -- writeup "PortSwigger lab name"
npm run new -- kb "SSRF to internal admin"
npm run new -- journal "What I studied today"   # private, gitignored
npm run news                                     # refresh Resources headlines
```

## Where to edit

| What | File |
| --- | --- |
| Name, bio, email, socials, nav | `src/data/site.ts` |
| Skill matrix | `src/data/skills.ts` |
| Certifications (dates and verify links) | `src/data/certifications.ts` |
| Projects (GitHub and demo links) | `src/data/projects.ts` |
| Tools for the revision hub | `src/content/tools/*.json` (copy one to add a tool) |
| Learning tracks | `src/content/tracks/*.json` |
| Resource links | `src/data/resources.ts` |
| News sources | `scripts/feeds.json` |
| Write-ups and notes | `src/content/writeups`, `src/content/knowledge-base` |
| Private journal and goals | `private/` (gitignored, see `private/README.md`) |
| Resume | replace `public/resume.pdf` |

Search the project for `TODO` and `your-email@example.com` to find placeholders.

## Public or private notes

- `draft: true` hides a note from the public site.
- `visibility: private` hides it from the public site, but the Markdown file is still in your repository. If the repo is public, anyone can read it on GitHub.
- For anything that must never be public, put it in `private/` (gitignored) or keep the repository private.

## Deploy for free

**GitHub Pages** (repository must be public on the free plan)

1. Create a repository and push this folder.
2. In `astro.config.mjs` set `site` to `https://<user>.github.io` and, for a project repo, `base` to `/<repo>`.
3. Repository Settings, Pages, Source: GitHub Actions.
4. Push to `main`. `.github/workflows/deploy.yml` builds, runs the leak check and deploys. It also runs daily to refresh the news.

**Netlify** (works with private repositories)

1. Import the repository. Build command `npm run build`, publish directory `dist` (already in `netlify.toml`).
2. `public/_headers` supplies the security headers.

## Private hosting later

When you want the admin view online, host `dist-admin/` behind real authentication (for example Cloudflare Access or Netlify password protection). Do not put it on a public URL.

See `SECURITY.md` for how the safeguards work.
