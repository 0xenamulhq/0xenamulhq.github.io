---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "SAST",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 380,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "static-analysis",
    "dast",
    "sca",
    "code-review",
    "ci-cd-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "semgrep"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Source Code Analysis Tools",
      "url": "https://owasp.org/www-community/Source_Code_Analysis_Tools",
      "kind": "standard"
    },
    {
      "title": "Semgrep documentation",
      "url": "https://github.com/semgrep/semgrep",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

SAST scans source code for security flaws without running it, usually inside the pipeline.

## Definition

Static Application Security Testing: pattern and data-flow analysis of source code to find injection, hard-coded secrets and unsafe API use.

## Why it matters

Early, cheap detection of whole bug classes; needs triage because of false positives.

## Core concepts

- **Rules and patterns**.
- **Taint tracking**.
- **False positives**.
- **IDE and CI integration**.
- **Baselines**.

## How it works

1. Run the scanner on a commit.
2. Review findings.
3. Fix or suppress with reason.
4. Block on high severity.

## Worked example

Run `semgrep --config auto` on a small project and triage the first five findings.

## Attack scenarios

SAST does not find logic and authorization bugs; teams relying on it alone miss them.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Combine with DAST, SCA and manual review.

## Revision questions

- What can SAST not find?
- Why baseline findings?
