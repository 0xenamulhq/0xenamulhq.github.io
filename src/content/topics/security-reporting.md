---
{
  "domain": "b22-security-research-methodology",
  "subject": "Proof and reporting",
  "title": "Security reporting",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 552,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reporting",
    "finding-risk-rating",
    "responsible-disclosure",
    "testing-evidence-collection"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: WSTG reporting",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Security reporting is communicating risk clearly, to the people who must fix it and the people who fund the fix.

## Definition

Producing structured vulnerability reports and advisories with summary, impact, reproduction, evidence, severity and remediation for technical and executive readers.

## Why it matters

Your report is the product. Good ones get fixed, paid and remembered.

## Core concepts

- **Audience split**.
- **Structure**.
- **Reproducibility**.
- **Severity reasoning**.
- **Tone**: factual, non-blaming.

## How it works

1. Draft while testing.
2. Write executive summary and technical detail.
3. Attach evidence.
4. Review cold and send via the agreed channel.

## Worked example

Write a one-page report for a lab XSS: title, impact, steps, evidence, fix, rating.

## Attack scenarios

Poor reports delay fixes and can create disputes.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use templates, peer review, retest after fixes. See [Reporting](../topics/reporting/).

## Revision questions

- Who are the two audiences?
- What makes a report reproducible?
