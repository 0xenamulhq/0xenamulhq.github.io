---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Engineering practice",
  "title": "Code review",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 101,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "source-code-auditing",
    "static-analysis",
    "secure-software-development",
    "testing"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "semgrep"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Code Review Guide",
      "url": "https://owasp.org/www-project-code-review-guide/",
      "kind": "standard"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Code review is peers reading each other's changes before they ship. It catches bugs and shares knowledge.

## Definition

Systematic examination of code changes for correctness, maintainability and security by someone other than the author.

## Why it matters

Review is the cheapest control for injection, authorisation and secret-handling mistakes; reading diffs is also how you learn bug patterns.

## Core concepts

- **Review checklists**.
- **Security-focused review**.
- **Small changes**.
- **Automated checks**.
- **Culture**.

## How it works

1. Author opens a change.
2. Reviewer reads with a checklist.
3. Comments and fixes follow.
4. Approved change merges.

## Worked example

Review a small open-source pull request looking only for validation, authorization and secrets issues.

## Attack scenarios

Missed reviews let vulnerabilities ship.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Mandatory review, security checklists, automated scanning on pull requests.

## Revision questions

- Name three security checks in review.
- Why keep changes small?
