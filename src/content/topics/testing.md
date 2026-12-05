---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Engineering practice",
  "title": "Testing",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 99,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "debugging",
    "ci-cd",
    "secure-software-development",
    "code-review"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "python"
  ],
  "tools": [],
  "references": [
    {
      "title": "Python documentation",
      "url": "https://docs.python.org/3/",
      "kind": "official"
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

Tests are programs that check other programs. Good tests catch bugs before users or attackers do.

## Definition

Unit, integration, system and security tests, including regression tests for fixed vulnerabilities.

## Why it matters

After a fix, a regression test keeps the bug from coming back; security tests encode abuse cases.

## Core concepts

- **Unit/integration/end-to-end**.
- **Test data**.
- **Abuse cases**.
- **Coverage**.
- **CI integration**.

## How it works

1. Write a test for expected behaviour.
2. Add tests for misuse.
3. Run automatically.
4. Fail the build on regressions.

## Worked example

Add a test that requests another user's resource and expects 403/404; run it on every change.

## Attack scenarios

Untested access-control paths regress silently.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Security test cases, CI enforcement, test every fixed vuln.

## Revision questions

- What is a regression test?
- Give a security test for an object-level check.
