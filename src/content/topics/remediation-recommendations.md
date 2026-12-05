---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Reporting and follow-up",
  "title": "Remediation recommendations",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 226,
  "prerequisites": [
    "reporting"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reporting",
    "finding-risk-rating",
    "retesting",
    "input-validation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "OWASP ASVS",
      "url": "https://owasp.org/www-project-application-security-verification-standard/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A recommendation says *how to fix it*, specifically enough that a developer can act today. "Sanitise input" is not a recommendation; "use a parameterised query at this line" is.

## Definition

Concrete, prioritised, verifiable guidance to remove or reduce a vulnerability, addressing root cause first and including interim mitigations.

## Why it matters

The fix is what the client is paying for. Good remediation advice shows you understand the system and earns repeat work and trust.

## Core concepts

- **Root cause versus symptom**: fix the class of bug, not one payload.
- **Defence in depth**: add secondary controls.
- **Short-term and long-term**: quick mitigation now, structural fix later.
- **Code and config examples**: patched snippets in the right language.
- **Verification**: how the team can confirm the fix.

## How it works

Identify the root cause, name the control that prevents it (parameterised queries, output encoding, ownership checks, allowlists), show a small before/after, and give a test the developer can run.

## Worked example

Before: `query("SELECT * FROM orders WHERE id=" + id)`. After: a parameterised query that also filters by the signed-in user: `SELECT * FROM orders WHERE id = ? AND user_id = ?`. Verification: request another user's order ID and expect a 404.

## Where to learn (free resources)

OWASP Cheat Sheets for every web class, ASVS requirements, the Defences section of each deep dive here.

## Defences

Link every recommendation to a standard (ASVS, CWE) and re-test after fixes.

## Revision questions

- Why prefer root-cause fixes?
- What is an example of a verifiable fix test?
