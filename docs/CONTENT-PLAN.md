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
| **How an expert learns and practises this** | A staged practice plan: understand, reproduce by hand, automate, find in real code, explain |
| **Where to learn** | Curated external resources, free first, ordered from beginner to advanced |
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
