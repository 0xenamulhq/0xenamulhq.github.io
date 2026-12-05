---
{
  "domain": "b22-security-research-methodology",
  "subject": "Research skills",
  "title": "Root cause analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 540,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "patch-analysis",
    "vulnerability-reproduction",
    "source-code-auditing",
    "reporting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Root cause thinking in secure development",
      "url": "https://owasp.org/www-project-application-security-verification-standard/",
      "kind": "standard"
    },
    {
      "title": "CWE",
      "url": "https://cwe.mitre.org/",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Understanding root causes",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The symptom is what you saw; the root cause is *why* it was possible. Fixing the symptom leaves the bug.

## Definition

Root cause analysis determines the underlying design or coding fault that allows a vulnerability, rather than the surface behaviour.

## Why it matters

Good root-cause statements produce better fixes, show deep understanding in reports and help prevent the whole class.

## Core concepts

- **Symptom vs cause**.
- **Five whys**: keep asking why.
- **Missing control**: validation, authorisation, encoding.
- **Design vs implementation fault**.
- **Class-level fix**.

## How it works

1. State the symptom.
2. Trace data/control flow to the fault.
3. Ask why the control was absent.
4. Describe the fix at class level.
5. Check for siblings.

## Worked example

Symptom: users can read others' invoices. Cause: ownership is checked in the UI but not in the API handler. Fix: enforce in the data-access layer for all handlers.

## Attack scenarios

Not applicable as an attack; it is the analytical step that turns a finding into a lasting fix.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Fix the cause, add tests, add secure defaults in frameworks, review related code.

## Revision questions

- Symptom vs root cause example?
- Why fix the class?
