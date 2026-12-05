---
{
  "domain": "b22-security-research-methodology",
  "subject": "Analysis techniques",
  "title": "Dynamic analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 544,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "static-analysis",
    "fuzzing",
    "source-code-auditing",
    "vulnerability-identification"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl",
    "strings"
  ],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Testing tools and labs",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: WSTG",
      "url": "https://owasp.org/www-project-web-security-testing-guide/",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Dynamic testing",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Running the program and watching what it does, instead of only reading its code.

## Definition

Dynamic analysis tests software while it runs, observing behaviour, requests, memory, files and network activity to find vulnerabilities (DAST, debugging, tracing, fuzzing).

## Why it matters

It finds runtime and configuration problems static tools cannot see and confirms whether a suspected bug is actually reachable.

## Core concepts

- **DAST and interactive testing**.
- **Instrumentation and tracing**.
- **Proxying and replay (Burp)**.
- **Coverage**.
- **Complement to static analysis**.

## How it works

1. Run the target in a controlled environment.
2. Drive it with inputs.
3. Observe responses and side effects.
4. Reproduce interesting behaviour.

## Worked example

Proxy a lab app through Burp, replay requests while altering parameters, and compare responses to a baseline.

## Attack scenarios

Runtime-only flaws: authorization gaps, misconfigurations, race conditions, injection reachable only after login.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

DAST in CI against staging, authenticated scans, combine with SAST and manual testing.

## Revision questions

- Static vs dynamic analysis?
- What can dynamic testing find that static cannot?
