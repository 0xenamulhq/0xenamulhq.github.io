---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Preparation",
  "title": "Rules of engagement",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 207,
  "prerequisites": [
    "scope-and-authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "scope-and-authorization",
    "safe-validation",
    "reporting",
    "reconnaissance"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "PTES: pre-engagement interactions",
      "url": "https://github.com/penetration-testing-execution-standard/ptes",
      "kind": "standard"
    },
    {
      "title": "NIST SP 800-115: Technical Guide to Information Security Testing",
      "url": "https://www.nist.gov/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Rules of engagement (RoE) are the ground rules of a test: what you may do, when, how hard, and who to call if something breaks. Scope says *where*; RoE says *how*.

## Definition

A document agreed before testing that sets allowed techniques, testing windows, rate limits, data-handling rules, escalation contacts and what to do on finding something critical or touching a live production risk.

## Why it matters

Real systems have real users. RoE protect them (no outages, no data exposure) and protect you (clear proof you acted as agreed). Many bounty programs embed RoE in their policy.

## Core concepts

- **Allowed and forbidden actions**: for example brute force allowed with a rate cap; denial of service, social engineering and destructive payloads forbidden.
- **Testing window**: dates and hours, especially for production.
- **Escalation path**: who to contact immediately for a critical issue or accidental impact.
- **Data handling**: how long evidence is kept, how it is stored and destroyed.
- **Credentials and test accounts**: whether the client provides them and what they can do.

## How it works

Agree the RoE in writing, restate the key limits in your own notes, and check each planned action against them. If a step might breach a rule (for instance, a heavy scan against a fragile host), ask first. After testing, confirm you stayed within the RoE in the report.

## Worked example

A client allows authenticated testing of a web app 22:00-06:00 with at most 10 requests per second and forbids bulk data download. You configure your fuzzer to 8 req/s, use two supplied test accounts, prove an IDOR by reading *your own second account's* record, and stop there. You note the times in your log.

## Where to learn (free resources)

PortSwigger Academy for safe practice, PTES pre-engagement guidance, and real bounty program policies on HackerOne for plain-language RoE.

## Defences

Treat RoE as a checklist you re-read before each session, automate rate limits in your tools, and keep an action log.

## Revision questions

- Scope versus RoE: what does each answer?
- Who do you call if a scan degrades production?
