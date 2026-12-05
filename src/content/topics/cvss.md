---
{
  "domain": "b22-security-research-methodology",
  "subject": "Research skills",
  "title": "CVSS",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 539,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "finding-risk-rating",
    "cve-analysis",
    "reporting",
    "security-reporting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Risk Rating Methodology",
      "url": "https://owasp.org/www-community/OWASP_Risk_Rating_Methodology",
      "kind": "standard"
    },
    {
      "title": "NVD: CVSS calculators and guidance",
      "url": "https://nvd.nist.gov/vuln-metrics/cvss",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

CVSS turns a vulnerability's characteristics into a 0-10 score so people can compare and prioritise.

## Definition

The Common Vulnerability Scoring System scores base metrics (attack vector, complexity, privileges required, user interaction, scope, confidentiality/integrity/availability impact), plus temporal and environmental adjustments.

## Why it matters

Programs and clients quote CVSS; you need to justify each metric and know its limits.

## Core concepts

- **Attack vector and complexity**.
- **Privileges required and user interaction**.
- **Scope**.
- **CIA impact**.
- **Environmental context**.

## How it works

1. Pick each metric from the finding facts.
2. Compute the vector and score.
3. Map the score to a severity band.
4. Adjust for context and explain.

## Worked example

Score a lab IDOR: network, low complexity, low privileges, no interaction, high confidentiality impact. Write one line per metric.

## Attack scenarios

Not an attack; inflated or deflated scores mislead prioritisation.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Score consistently, document assumptions, pair the score with business impact.

## Revision questions

- What does 'scope changed' mean?
- Why is CVSS not the whole story?
