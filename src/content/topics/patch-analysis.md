---
{
  "domain": "b22-security-research-methodology",
  "subject": "Research skills",
  "title": "Patch analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 541,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cve-analysis",
    "root-cause-analysis",
    "source-code-auditing",
    "vulnerability-reproduction"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "GitHub: browsing commits and diffs",
      "url": "https://github.com/",
      "kind": "tutorial"
    },
    {
      "title": "CWE",
      "url": "https://cwe.mitre.org/",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Patch diffing",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Comparing the vulnerable and fixed versions of software shows you exactly what the bug was, because the patch is the answer key.

## Definition

Patch analysis (diffing) compares code or binaries before and after a fix to identify the vulnerable logic, the conditions to trigger it and how complete the fix is.

## Why it matters

It explains root cause, finds incomplete fixes and variants, and is the standard way to understand a published CVE.

## Core concepts

- **Diff**: line-level changes between versions.
- **Root cause**: the faulty assumption the patch corrects.
- **Incomplete fix**: other paths with the same flaw.
- **Regression tests added**: hints of the trigger.
- **Variant analysis**: search for the same pattern elsewhere.

## How it works

1. Identify fixed and vulnerable versions.
2. Generate the diff.
3. Isolate the security-relevant hunk.
4. Explain the bug in one sentence.
5. Look for the same pattern elsewhere.

## Worked example

A patch adds an ownership check to one endpoint. You diff the repository, find three sibling endpoints with the same missing check, and report them as variants.

## Attack scenarios

Attackers diff patches quickly after release to learn bugs ('1-day'), so slow patching is dangerous.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch fast, fix classes of bugs, add regression tests, review sibling code paths.

## Revision questions

- Why do attackers study patches?
- What is variant analysis?
