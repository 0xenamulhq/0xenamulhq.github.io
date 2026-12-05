---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "DAST",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 381,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sast",
    "sca",
    "dynamic-analysis",
    "ci-cd-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nuclei"
  ],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "OWASP: Web Security Testing Guide",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Web Security Academy: Testing labs",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

DAST tests a running application from the outside, the way an attacker would.

## Definition

Dynamic Application Security Testing: automated scanning and crawling of a deployed app to find runtime vulnerabilities.

## Why it matters

It finds configuration and runtime issues, but needs authentication setup and misses deep logic bugs.

## Core concepts

- **Crawling and scanning**.
- **Authenticated scans**.
- **Staging vs production**.
- **Result triage**.
- **CI integration**.

## How it works

1. Point scanner at a test environment.
2. Provide credentials.
3. Scan and collect findings.
4. Verify and fix.

## Worked example

Run a DAST scan against a local lab app and compare its findings to what you find manually.

## Attack scenarios

Scanners miss business logic and chained issues; manual testing remains essential.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Scan staging regularly, combine with manual testing.

## Revision questions

- DAST vs SAST?
- Why test staging first?
