---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "Regular expressions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 43,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "shell-scripting",
    "pipes-and-redirection",
    "input-validation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "grep",
    "egrep",
    "sed",
    "awk"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Regular expression Denial of Service",
      "url": "https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS",
      "kind": "standard"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Regular expressions describe text patterns so tools can find or replace them.

## Definition

A pattern language with literals, classes, quantifiers, anchors and groups, used by `grep`, `sed`, `awk` and programming languages.

## Why it matters

Essential for log analysis, recon filtering, WAF rules and input validation, and a source of ReDoS and bypass bugs.

## Core concepts

- **Literals and classes**.
- **Quantifiers `* + ? {n}`**.
- **Anchors `^ $`**.
- **Groups and alternation**.
- **Greedy vs lazy**.

## How it works

1. Engine compiles the pattern.
2. Scans input for matches.
3. Returns match positions or groups.
4. Backtracking may be costly.

## Worked example

`grep -E '^[a-z]+@[a-z.]+$' emails.txt` on a lab file; then test a tricky input.

## Attack scenarios

Weak validation regexes are bypassed; catastrophic backtracking causes denial of service.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Anchor patterns, use allowlists, avoid nested quantifiers, test with hostile input.

## Revision questions

- Why anchor a validation regex?
- What is ReDoS?
