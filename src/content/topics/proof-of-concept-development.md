---
{
  "domain": "b22-security-research-methodology",
  "subject": "Proof and reporting",
  "title": "Proof-of-concept development",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 547,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "safe-validation",
    "vulnerability-reproduction",
    "reporting",
    "exploitation-methodology"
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
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    },
    {
      "title": "PortSwigger Web Security Academy: Writing clear reproduction in labs",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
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

A proof of concept (PoC) is the smallest demonstration that a bug is real. It should convince, not cause damage.

## Definition

A PoC is a minimal, safe artifact (request, script, page or steps) that demonstrates a vulnerability and its impact on authorised systems.

## Why it matters

Triagers accept what they can run. A clean PoC speeds acceptance and avoids accusations of over-reach.

## Core concepts

- **Minimal**: only what is needed.
- **Safe**: harmless marker, own accounts.
- **Self-contained**: placeholders for secrets.
- **Documented**: versions and prerequisites.
- **Repeatable**: works from a clean state.

## How it works

1. Reduce to the shortest reproduction.
2. Replace real data with test data.
3. Wrap in a script or exact request list.
4. Test from scratch.
5. Attach with an explanation of impact.

## Worked example

For a lab CSRF, a PoC is a small HTML page that submits a harmless state change on a test account, plus a note on which header/flag is missing.

## Attack scenarios

PoCs are also what attackers reuse, which is why you publish only after a fix and never include real victim data.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Share PoCs privately, redact secrets, limit to proof of exposure.

## Revision questions

- What makes a PoC good?
- What should never be in one?
