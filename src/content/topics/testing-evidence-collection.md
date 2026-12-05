---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Reporting and follow-up",
  "title": "Testing evidence collection",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 223,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reporting",
    "safe-validation",
    "evidence-collection",
    "finding-risk-rating"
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
      "title": "PortSwigger: Burp Suite documentation",
      "url": "https://portswigger.net/burp/documentation",
      "kind": "official"
    },
    {
      "title": "OWASP WSTG: reporting and evidence",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Evidence is what lets someone else see exactly what you saw. Collect it as you go, because you rarely get a second chance at the same state.

## Definition

Recording requests, responses, screenshots, timestamps and notes that demonstrate a finding and make it reproducible, while protecting sensitive data.

## Why it matters

Reports without evidence get "cannot reproduce". Evidence also shows you stayed in scope and can resolve disputes.

## Core concepts

- **Raw requests and responses**: saved from Burp Repeater or `curl` commands.
- **Timestamps and environment**: when, which host, which account, which build.
- **Screenshots and short recordings**: for UI-visible impact.
- **Minimal and redacted**: strip real personal data and secrets; keep only what proves the point.
- **Organised storage**: one folder per finding.

## How it works

Name each finding, save the request/response pair that proves it, annotate what to look at, redact, and store notes of cleanup. Re-run your own steps from the saved evidence before submitting.

## Worked example

Finding folder `idor-orders/`: `request.txt`, `response-userA.json`, `response-userB.json` (test data), a one-line diff note, and `repro.sh` containing a `curl` command with the two session tokens replaced by placeholders.

## Where to learn (free resources)

Burp documentation, write-ups of your own labs, disclosed bounty reports for good examples.

## Defences

Encrypt stored evidence, delete it after the retention period and never share real user data.

## Revision questions

- Why redact evidence?
- What should a reproduction script contain?
