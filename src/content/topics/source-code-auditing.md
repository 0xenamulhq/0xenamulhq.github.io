---
{
  "domain": "b22-security-research-methodology",
  "subject": "Analysis techniques",
  "title": "Source-code auditing",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 542,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "static-analysis",
    "code-review",
    "sast",
    "vulnerability-identification",
    "patch-analysis"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Code Review Guide",
      "url": "https://owasp.org/www-project-code-review-guide/",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Source code review",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "PortSwigger Web Security Academy: Labs and whitebox practice",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Reading the code to find bugs, instead of poking from outside. You follow untrusted input to dangerous operations.

## Definition

Source-code auditing is the manual and tool-assisted review of source to find security vulnerabilities, typically by tracing data from sources (user-controlled input) to sinks (dangerous functions).

## Why it matters

Whitebox review finds bugs black-box testing misses and confirms suspicions faster. It is step four in your methodology and a bounty skill for open-source targets.

## Core concepts

- **Source**: where untrusted data enters (request, file, DB).
- **Sink**: dangerous operation (query, command, render, deserialize, file path).
- **Sanitiser/validator**: what stands between them.
- **Trust boundaries**: where assumptions change.
- **Entry-point inventory**: routes, handlers, jobs.

## How it works

1. List entry points.
2. Grep for dangerous sinks.
3. Trace backwards to sources.
4. Check validation and authorisation.
5. Confirm in a running instance.

## Worked example

Grep a lab PHP app for `mysqli_query(` and follow `$_GET['id']` into it. If it is concatenated, you have SQL injection; the fix is a prepared statement.

## Attack scenarios

On open-source targets, an auditor finds a path traversal in a file handler by following a filename parameter to `open()`.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Secure-by-default frameworks, input validation, parameterised APIs, code review checklists, SAST in CI.

## Revision questions

- Define source and sink.
- Why confirm statically found bugs dynamically?
