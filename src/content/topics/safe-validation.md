---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Testing and exploitation",
  "title": "Safe validation",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 218,
  "prerequisites": [
    "vulnerability-identification"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "exploitation-methodology",
    "vulnerability-identification",
    "scope-and-authorization",
    "rules-of-engagement",
    "reporting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "PTES: exploitation guidance",
      "url": "https://github.com/penetration-testing-execution-standard/ptes",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Safe validation means proving a vulnerability is real *with the smallest, least harmful test that still convinces*. You show it can happen without causing the damage it could cause.

## Definition

Confirming exploitability using minimal, reversible, non-destructive actions on authorised systems, ideally against your own test accounts and data, and stopping once impact is demonstrated.

## Why it matters

It keeps production safe, keeps you inside the rules ([Scope and authorization](../topics/scope-and-authorization/)) and still produces a report triagers accept. Over-exploiting is a common way to turn a good finding into a problem.

## Core concepts

- **Minimal proof**: the smallest observation that demonstrates the issue (a harmless marker, a read of your own second account's record).
- **Reversibility**: prefer actions you can undo; clean up test data.
- **Own accounts and data**: use two accounts you control to prove access-control flaws.
- **Stop conditions**: decide in advance when to stop (real data seen, instability, rate limits).
- **Evidence**: capture requests, responses and timestamps ([Testing evidence collection](../topics/testing-evidence-collection/)).

## How it works

Confirm the behaviour → reduce to the smallest reproducible request → choose a harmless proof → run it once or twice, not in a loop → capture evidence → clean up → report with impact explained rather than demonstrated at scale.

## Worked example

For a suspected IDOR you log in as test user A, request test user B's order by changing the ID, and screenshot the response showing B's *test* data. You do not iterate through other IDs. In the report you state that sequential IDs would expose all orders and let the program verify.

## Where to learn (free resources)

PortSwigger Academy labs (practise full exploitation safely there), program policies on HackerOne, PTES exploitation guidance.

## Defences

Programs can help researchers by providing test accounts and sandboxes; organisations can monitor for abnormal volume to catch careless or malicious enumeration.

## Revision questions

- What makes a proof "minimal"?
- Why use two test accounts for access-control bugs?
