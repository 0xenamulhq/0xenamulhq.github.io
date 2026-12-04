# Content plan: the deep-dive standard

Goal: understand each topic the way a working expert does, not just recognise it.
A page marked **Deep dive** (`"depth": "deep"` in its front matter) follows this standard.
`npm run check:content` fails if a deep-dive page is missing a required section.

## Sections of a deep-dive page

| Section | What it gives you |
|---|---|
| In plain words | The idea in everyday language, with an analogy |
| Definition | The precise statement, with CWE / RFC / OWASP names |
| Why it matters | Real impact, and where it shows up in jobs and exams |
| **Mental model** | The single picture an expert keeps in their head, so new variants make sense without memorising |
| Core concepts | The vocabulary you need, each term explained |
| How it works | The mechanism step by step, with raw requests and responses |
| **Deep dive** | Internals, variants, edge cases, filter bypasses, what changes between technologies |
| Worked example | A full lab walkthrough from first request to proof |
| Attack scenarios | What attackers achieve, including chaining into higher impact |
| **Whitebox: source to sink** | Vulnerable code, why it is vulnerable, and the fixed code |
| Detection and evidence | What defenders and logs see, so you can also work blue team |
| Common mistakes | Mistakes made by testers and by developers |
| Defences | What actually fixes it, in order of strength |
| **Practise this (labs, in order)** | Named labs to do, in order (PortSwigger topic labs by tier, HTB Academy, your own build-and-break). Practical first. |
| **Chains** | What this bug chains into and what chains into it, pointing at the Chaining playbook |
| **Study real reports** | Links to disclosed HackerOne reports / advisories of this class, with what to notice |
| Real-world cases | Publicly reported incidents or bug classes, described carefully |
| Practical exercises | Hands-on tasks you can do in your own lab |
| **Interview questions** | Questions you would be asked for a junior pentester or AppSec role |
| Revision questions | Short checks for spaced repetition |

Rules: original wording, no invented incidents or links, only test systems you own or are
allowed to test, and mark anything uncertain as such.

## Order of work

1. Deep rewrites of the web core: SQL injection, XSS, access control / IDOR, SSRF, authentication,
   then the rest of the web and API topics.
2. Deep rewrites of networking topics.
3. New topics, written straight to the deep standard: Linux fundamentals, Linux and Windows
   privilege escalation, Active Directory, then the other domains in the Knowledge map order.

Progress is shown on the Knowledge map ("N rewritten as deep dives").

## Automated batch workflow (for scheduled runs)

Each scheduled run is a fresh session with no memory. Follow these steps exactly.

1. Attach the repo with push access and clone it, then `cd` in and `npm ci`.
2. `node scripts/next-topics.mjs 40` — the work queue, highest priority first.
   Columns: `slug  target(deep|standard)  new|upgrade  domain  title`.
3. Take the top batch (aim for ~10-14 topics; do more only if time clearly allows).
   Write each to a body file in a temp dir `/tmp/batch/<slug>.md`:
   - First a JSON object of frontmatter ADDITIONS: `depth` ("deep" or "standard"),
     `related` (existing topic slugs only), `commands`, `tools`, `labs`, `references`
     (allowlisted hosts; free sources first). Then a line `---`, then the Markdown body.
   - `target=deep`: write the full deep-dive (all required sections, see the table above).
   - `target=standard`: a clear, example-rich page for a foundational concept:
     In plain words, Definition, Why it matters, Core concepts, How it works,
     Worked example, Where to learn (free resources). No attack-only sections.
4. `node scripts/merge-topic-body.mjs /tmp/batch src/content/topics <YYYY-MM-DD>`
   (keeps each topic's existing frontmatter, sets written:true + lastReviewed, merges the additions).
5. `npm run check:content` then `npm run verify`. Fix any errors (bad related slug,
   missing required section) and re-run until clean.
6. Commit and push to `main` with a clear message listing the topics; watch the deploy.

Content rules (unchanged): understanding + practice, never a weaponised step-by-step.
Link PortSwigger labs by tier, HackerOne Hacktivity filters, HackTricks and OWASP.
Only reference allowlisted hosts. Do not invent incidents, CVEs or report URLs.
Stop a batch early rather than rush or exceed safe limits; the next run continues the queue.
