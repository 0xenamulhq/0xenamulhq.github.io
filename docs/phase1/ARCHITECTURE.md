# Phase 1: Audit and architecture report

Scope: audit the existing project and design the data model for the Cybersecurity Knowledge and Learning system.
No site files were changed. Everything new is under `docs/phase1/`, plus one `test:model` script in `package.json`.
Check the design with `npm run test:model`.

---

## 1. What exists today

**Stack:** Astro 7 (static output), Tailwind CSS 4, TypeScript, content collections with the glob loader, Zod validation. Only 8 runtime dependencies. No UI framework. Browser scripts are small TypeScript modules.

**One codebase, three builds** (`src/lib/access.ts`):

| Mode | Command | Shows | Deployed |
| --- | --- | --- | --- |
| public | `npm run build` | recruiter site | yes, at the site root |
| hidden | built by `npm run build` into `dist/<hidden dir>/` | admin interface, public content only | yes, unlisted |
| admin | `npm run dev`, `npm run build:admin` | everything, including drafts, private notes, journal, goals | never |

**Inventory:** about 100 source files, 3,500 lines of Astro/TypeScript, 24 tool files (3,400 lines of JSON), 6 learning tracks, 2 write-ups, 2 knowledge-base notes, 34+ admin pages in the hidden copy.

**Reusable components**

| Component | Reuse in the new system |
| --- | --- |
| `BaseLayout`, `AdminBar` | Page shell and the admin menu (the menu will gain a "Learn" group). |
| `SectionHeading`, `Icon` | Headings and icons everywhere. |
| `ToolDetail` (4 level tabs, copy buttons, revision ticks) | Pattern for command and topic pages; tabs and copy logic get extracted into small shared modules. |
| `TrackCards`, `Explore` pages | Pattern for domain and path cards. |
| `SkillMatrix` tabs and `dialog` | Tab logic reused for the role comparison view. |
| `scripts/progress.ts` | Extended to version 2. Version 1 keys stay untouched. |
| `scripts/check-public.mjs` | Extended so new content cannot leak into the public build. |

**Existing data that will be linked, not copied**

- 24 `tools` entries (4 levels, scenarios, chains, interview questions).
- 6 `tracks` (free-text items, per-track checkboxes).
- `src/data/skills.ts` (chips by name), `methodology.ts`, `resources.ts`.

## 2. Duplicated functionality found

1. **Tool names are typed twice.** `skills.ts` chips and `tools/*.json` are matched by normalised name. A typo silently loses the link. Fix: chips reference tool ids.
2. **Tracks and tools are unrelated.** Track "Tools" items are free text, not links to tool entries. Fix: tracks gain optional `topic` and `tool` ids (backward compatible).
3. **Two progress concepts.** Tool revision (4 booleans per tool) and track ticks (booleans per item). Neither has a status, a date or a review schedule. Fix: keep both, add a topic-level progress map beside them.
4. **No shared vocabulary of domains.** "Digital Forensics" appears as a skill chip, a track and a tool category with no common id. Fix: one `domains` collection that all of them reference.
5. **Resources** (links) overlap with future per-topic references. Fix: topic references stay in the topic; the Resources page stays as a curated landing list.

## 3. Security and persistence audit

| # | Finding | Severity | What to do |
| --- | --- | --- | --- |
| 1 | The admin interface is deployed publicly and is only unlisted. The folder name is also in `hidden.config.json` and the README of a public repo. Anyone who reads the repo can open it. | **High, by design** | Treat everything in it as public. Phase 9 recommends a real login (Cloudflare Access) and a private repo. |
| 2 | Progress and notes live in `localStorage`. All GitHub Pages sites under `0xenamulhq.github.io` share one browser origin, so any other project site on that account could read them. | **Medium** | Do not host other apps or untrusted pages on this account's Pages, or move the workspace to its own origin in Phase 9. |
| 3 | `localStorage` is per browser and per origin. Local `localhost` and the deployed site do not share progress. Clearing site data or using a private window loses it. | Medium | Keep the export/import backup; Phase 9 adds reminders and a checksum. A cloud store needs authentication first. |
| 4 | Personal notes will be plain text in the browser. | Medium | Notes are size-capped, stored as plain text, never rendered as HTML, and never written into the repo. Anything truly private stays in the gitignored `private/` folder or a private deployment. |
| 5 | Backup import is already defensive: 500 KB limit, version check, strict ids, booleans only. | OK | Version 2 keeps the same rules (strict ids, enum statuses, date format, size caps). |
| 6 | No `innerHTML`, `eval` or inline scripts anywhere in `src/` or `public/`. | OK | A check will fail the build if one appears. |
| 7 | CSP uses `script-src 'self'`. `style-src` allows inline styles because the syntax highlighter emits them. | Low | Accepted. No user-controlled HTML exists to exploit it. |
| 8 | A scan for keys, tokens and private keys found only the words in tool notes and examples. `npm audit`: 0 vulnerabilities. | OK | Keep the audit in CI. |
| 9 | Report builder saves boilerplate text in `localStorage`. | Low | The page already warns not to save client secrets. |

**Rule for all new content:** it is public the moment it is deployed. Study material is fine. Personal notes, progress and anything about a real client are never committed.

## 4. Target architecture

### 4.1 Content collections (all admin-only, all validated)

```
src/content/
  domains/      JSON    A1-A12 (career) and B1-B22 (knowledge): id, code, title, summary
  roles/        JSON    one file per role (14-part template)
  topics/       MD      one file per topic: frontmatter + prose body
  commands/     JSON    one file per command (16-part template)
  labs/         MD/JSON one file per lab
  tools/        JSON    already exists, unchanged
  tracks/       JSON    already exists, unchanged
```

The draft schemas are in `docs/phase1/schema.mjs` and are tested.

- **Topics are Markdown** because they are mostly prose. Frontmatter carries `domain`, `subject`, `difficulty`, `importance` (core, recommended, optional), `tier`, prerequisites, subtopics, links to commands, tools, labs, roles, references and `lastReviewed`.
- **Subtopics live inside the topic** (a list with ids), so there are not thousands of tiny files. Each subtopic can still be tracked.
- **Commands are JSON** because every field is structured. `verification` is `verified` (needs a source URL and a date) or `unverified`. The site shows the label, so nothing is presented as checked when it was not.
- **One id space per collection.** Ids are lowercase kebab-case, which also keeps them safe as storage keys.
- **No duplicates by construction:** a topic exists once and everything else links to it by id (roles, commands, labs, tracks, tools).

### 4.2 Integrity checks (`scripts/check-content.mjs`, added to `npm run verify`)

Fails the build on: unknown or dangling ids, duplicate ids or duplicate normalised titles in a domain, prerequisite cycles, references to hosts not on the allowlist, non-https links, `verified` commands without a source, labs without the authorised-environment flag, full-tier topics missing their required headings, and topics older than 18 months without a review flag. The tested draft already covers most of these.

### 4.3 Routes and navigation

```
/admin/                     dashboard (focus path first)
/admin/careers/             domain cards         /admin/careers/<domain>/   /admin/careers/role/<id>/
/admin/compare/             role and domain comparison
/admin/knowledge/           22 domains          /admin/knowledge/<domain>/ /admin/topics/<id>/
/admin/commands/            categories          /admin/commands/<category>/ /admin/commands/<id>/
/admin/labs/  /admin/labs/<id>/
/admin/revision/            due list, quizzes
/admin/search/              global search
(existing) /admin/tools/  /admin/tracker/  /admin/reports/  /admin/guide/
```

The admin bar becomes grouped (Learn: Careers, Knowledge, Commands, Labs, Revision; Work: Tools, Reports, Guide, Tracker) and collapses to a menu on phones. Breadcrumbs come from the domain, subject and topic fields. All existing routes stay.

### 4.4 Progress model (browser only, version 2)

Existing keys `portfolio:rev:v1` and `portfolio:trk:v1` are not changed. New keys, each small so writes stay cheap:

| Key | Content |
| --- | --- |
| `portfolio:kms:topics:v2` | topic id -> `{status, mastery 0-4, fav, srs {step, due, last}}` |
| `portfolio:kms:labs:v2` | lab id -> `{done, date, note}` |
| `portfolio:kms:cmds:v2` | command id -> `{learned}` |
| `portfolio:kms:notes:v2` | topic id -> plain text, size-capped |
| `portfolio:kms:nav:v2` | recent topics, saved filters, current path |

Backup becomes `version: 2` and still imports `version: 1`. All values are validated on read and on import (enums, ids, ISO dates, caps).

**Status (8):** Not Started, Reading, Learning, Practicing, Needs Revision, Understood, Practically Completed, Mastered. **Mastery (4):** Familiarity, Understanding, Practical, Independent.

**Spaced repetition** (`docs/phase1/logic.mjs`, tested): steps of 1, 3, 7, 14 and 30 days. Easy moves up one step, difficult moves down one step, forgotten goes back to 1 day.

**Dashboard measures stay separate** and are computed over one chosen path, not the whole catalogue: exposure (any status), understanding (mastery 2 or more), practical (3 or more), independent (4). There is deliberately no single "overall percentage".

### 4.5 Search

A build step writes `/admin/search-index.json` (id, type, title, domain, difficulty, keywords). The browser loads it only on the search page. Ranking is a small prefix and keyword matcher (`logic.mjs`, tested) with filters for type, domain, difficulty and status, plus favourites and recents. No new dependency. About 1,000 entries is roughly 250 KB uncompressed, which is fine. If it ever feels slow, Pagefind is the upgrade.

### 4.6 Build size and speed

The brief implies roughly 560 topics, 110 roles and 300 commands: about 1,000 pages. The current build makes 43 hidden pages in about 2 seconds, so expect well under a minute. New pages exist only in the admin and hidden builds, never in the public site.

## 5. Content scale and honest limits

Counts taken from your brief: 12 career domains with 101 roles; 22 knowledge domains with about 550 topics (including 11 languages and 35 web vulnerability topics); 22 command categories with about 300 commands.

Writing a full 24-part page and a full 16-part command entry for every item is a very large amount of material, and accuracy matters more than volume. Proposed default depth, which you can change:

| Tier | Contents | Used for |
| --- | --- | --- |
| **full** | The whole template, worked examples, commands, labs, revision questions | Priority paths: web security, networking, Linux, cryptography basics, API security, privilege escalation (about 120 topics) |
| **compact** | Definition, why it matters, how it works, defences, references, questions | Most other topics |
| **stub** | Definition, prerequisites, references, status tracking | Research-level or niche domains (hardware, ICS, blockchain, satellite, quantum) until you reach them |

Rules that follow from the brief: wording is original, references come only from the allowlist and are real, command syntax is marked `unverified` unless I checked it against official documentation, and no page claims to be complete. Offensive-tooling and malware topics (for example C2, evasion and spyware) will be written at concept and defence level.

## 6. Phase plan (adjusted)

| Phase | Deliverable | You test it by |
| --- | --- | --- |
| 2 | Domains, roles, Career Map pages, comparison view. 12 domains; roles in 3 batches, priority roles first (web, application security, vulnerability research, SOC, AI security) | Open each domain, compare two roles, run `npm run verify` |
| 3 | Knowledge Map structure, all 22 domains with subjects and topic lists, global search, breadcrumbs | Search for a topic, filter by domain and difficulty |
| 4 | Command Library pages and categories, in batches of about 25 to 40 commands | Open a command, copy an example, check its verification label |
| 5 | Universal topic page, cross-links, full pages for the priority paths first | Follow a topic to its commands, labs and roles |
| 6 | Statuses, mastery, spaced repetition, quizzes, weak topics | Mark a topic forgotten and see tomorrow's due list |
| 7 | Labs and assessments | Complete a lab and attach notes |
| 8 | Dashboard and analytics (four separate measures, focus path) | Pick a path and read its numbers |
| 9 | Authentication and persistence proposal and the changes that fit a static site | Export, wipe browser data, restore |
| 10 | Full test: routes, mobile layouts, data integrity, existing features | Run `npm run verify` and the checklist |

Each phase ends with a new zip and the six-point report you asked for. Existing pages and data stay in place throughout.

## 7. Decisions needed from you

I will proceed with these defaults unless you say otherwise:

1. **Depth tiers** as in section 5 (full for web security first).
2. **Personal notes stay in the browser**, not in the repo.
3. **Own search index**, no new dependency.
4. **New "Learn" group** in the admin menu, existing items kept.
5. **Order of roles and domains:** your focus first (web, application security, vulnerability research), then the rest.

## 8. How to test Phase 1

```bash
npm ci
npm run test:model     # validates the draft schemas, references, SRS rules, dimensions and search
npm run verify         # existing build and leak checks still pass
```
