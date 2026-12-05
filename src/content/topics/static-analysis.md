---
{
  "domain": "b22-security-research-methodology",
  "subject": "Analysis techniques",
  "title": "Static analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 543,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sast",
    "source-code-auditing",
    "dynamic-analysis",
    "code-review"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Source Code Analysis Tools",
      "url": "https://owasp.org/www-community/Source_Code_Analysis_Tools",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Static analysis",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "GitHub CodeQL documentation",
      "url": "https://github.com/github/codeql",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Checking code for problems without running it. Tools read the code and flag risky patterns.

## Definition

Static analysis examines source or compiled code without executing it, using pattern matching, data-flow and control-flow analysis to find vulnerabilities and defects.

## Why it matters

It scales across large codebases and runs in CI, but produces false positives and misses logic bugs, so it supports, not replaces, manual review.

## Core concepts

- **Pattern rules**: known dangerous calls.
- **Taint analysis**: tracking untrusted data from source to sink.
- **False positives/negatives**.
- **Rule tuning**: improve signal.
- **Complementary to dynamic testing**.

## How it works

1. Choose a tool and ruleset for the language.
2. Run on a clean build.
3. Triage findings; mark false positives.
4. Verify real issues manually.
5. Add to CI with a baseline.

## Worked example

Run a taint-style query on a lab project and review the reported flows; confirm one by running the app and sending the tainted value.

## Attack scenarios

Attackers and researchers use the same tools on open-source projects to find bugs before maintainers do.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Run SAST in CI, tune rules, require fixes for high-confidence findings, combine with dependency scanning.

## Revision questions

- What is taint analysis?
- Why do SAST tools miss logic bugs?
