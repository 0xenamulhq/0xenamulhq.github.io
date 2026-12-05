---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Reporting and follow-up",
  "title": "Finding risk rating",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 224,
  "prerequisites": [
    "cvss"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reporting",
    "cvss",
    "risk-assessment",
    "remediation-recommendations"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Risk Rating Methodology",
      "url": "https://owasp.org/www-community/OWASP_Risk_Rating_Methodology",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Severity is your honest answer to "how bad is this, really?". It combines how easy the bug is to exploit with how much damage it does, in *this* environment.

## Definition

Assigning a severity (for example Critical/High/Medium/Low/Informational) to a finding using a documented method such as CVSS or the OWASP risk model, adjusted for business context.

## Why it matters

Inflated ratings destroy credibility; deflated ones leave real risk unfixed. Triagers and clients notice both.

## Core concepts

- **Likelihood**: how easy to find and exploit, whether authentication is needed, user interaction required.
- **Impact**: confidentiality, integrity, availability and business effect.
- **CVSS**: a standard scoring system with base, temporal and environmental parts ([CVSS](../topics/cvss/)).
- **Context**: the same bug is worse on a payments app than on a brochure site.
- **Chaining**: combined impact can exceed the parts.

## How it works

Pick the method, score likelihood and impact, justify each choice in a sentence, then sanity-check: would a reasonable engineer agree with the label? State assumptions and what would change the rating.

## Worked example

Reflected XSS requiring a victim to click a crafted link on an app with HttpOnly cookies: typically Medium. The same XSS in a stored location on an admin page, chained with missing CSRF protections to create a new admin: High or Critical, and you say why.

## Where to learn (free resources)

FIRST CVSS guide, OWASP Risk Rating Methodology, calibrate against disclosed bounty reports.

## Defences

Use one method consistently, write the justification, and let a second person review ratings.

## Revision questions

- Why does context change severity?
- How can chaining change a rating?
