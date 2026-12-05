---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Reporting and follow-up",
  "title": "Retesting",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 227,
  "prerequisites": [
    "remediation-recommendations"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reporting",
    "remediation-recommendations",
    "safe-validation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "OWASP WSTG",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Retesting checks that a fix really worked and did not break something else. A "fixed" ticket is a claim; the retest is the proof.

## Definition

Re-running the original reproduction steps and nearby variants against the patched system, and recording the result per finding (fixed, partially fixed, not fixed, new issue).

## Why it matters

Fixes often address one payload but not the bug class, or move the flaw elsewhere. Retests close the loop and are a standard deliverable.

## Core concepts

- **Original steps**: your saved evidence makes this easy.
- **Variants and bypasses**: encoding changes, alternative parameters, other endpoints with the same pattern.
- **Regression**: did the fix break legitimate behaviour?
- **Status per finding**: clear, dated outcomes.

## How it works

Take the finding folder, repeat the steps, try a few bypass variants within scope, check adjacent endpoints, then update the report with status and evidence.

## Worked example

After the ownership-check fix, the original IDOR request returns 404. You try the same pattern on `/invoices/{id}` and find it unfixed; you record the first finding as fixed and a new related finding.

## Where to learn (free resources)

Re-attempt your own lab write-ups after adding the fix to your local build.

## Defences

Add the exploit as an automated regression test so it stays fixed.

## Revision questions

- What statuses can a retested finding have?
- Why check similar endpoints?
