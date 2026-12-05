---
{
  "domain": "b22-security-research-methodology",
  "subject": "Proof and reporting",
  "title": "Reproducible experiments",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 553,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "technical-research",
    "vulnerability-reproduction",
    "reading-research-papers",
    "proof-of-concept-development"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "git"
  ],
  "tools": [],
  "references": [
    {
      "title": "GitHub docs: keeping notes and repos",
      "url": "https://github.com/",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Research workflow",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

If you cannot repeat your own result, nobody else can trust it. Reproducible work records everything needed to redo it.

## Definition

Structuring tests and research so versions, configuration, inputs, commands and results are captured and repeatable by others.

## Why it matters

Reproducibility turns lab work into portfolio evidence and findings into accepted reports.

## Core concepts

- **Version pinning**.
- **Scripts over screenshots**.
- **Environment as code**: containers, compose files.
- **Notes with dates and commands**.
- **Version control**.

## How it works

1. Define the environment.
2. Script the steps.
3. Record outputs.
4. Re-run from scratch.
5. Commit to version control.

## Worked example

Package a lab exploit demo as a compose file plus a README with the exact commands and expected output.

## Attack scenarios

Not an attack topic; poor records waste hours and weaken credibility.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use containers, pinned versions and written steps.

## Revision questions

- What do you pin for a reproducible lab?
- Why scripts over screenshots?
