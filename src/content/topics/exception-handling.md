---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Exception handling",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 90,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "functions",
    "debugging",
    "testing",
    "secure-software-development"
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

Exceptions are how programs report that something went wrong. Handling them well keeps apps stable and quiet about internals.

## Definition

Mechanisms (`try/catch/finally`, error codes) for detecting, propagating and recovering from errors.

## Why it matters

Verbose errors leak stack traces and paths; swallowed errors skip security checks; fail-open handlers grant access.

## Core concepts

- **try/catch/finally**.
- **Fail closed**.
- **Logging vs displaying**.
- **Custom errors**.
- **Resource cleanup**.

## How it works

1. Code raises an error.
2. Handler catches or propagates it.
3. App decides to recover or abort.
4. Cleanup always runs.

## Worked example

Trigger an error in a lab web app and compare the debug page to a generic error page; note what each reveals.

## Attack scenarios

Information disclosure through stack traces; authorization code that falls through on exception.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Generic user-facing errors, detailed server-side logs, fail closed.

## Revision questions

- What does fail closed mean?
- Why avoid verbose errors?
