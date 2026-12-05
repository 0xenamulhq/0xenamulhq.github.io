---
{
  "domain": "b22-security-research-methodology",
  "subject": "Analysis techniques",
  "title": "Fuzzing",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 545,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dynamic-analysis",
    "differential-testing",
    "vulnerability-identification",
    "input-validation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl"
  ],
  "tools": [
    "ffuf",
    "burp-suite"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Burp Intruder and testing tools",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Fuzzing",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Fuzzing",
      "url": "https://owasp.org/www-community/Fuzzing",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Fuzzing means throwing lots of unexpected input at a target and watching for strange behaviour: errors, crashes, different responses.

## Definition

Fuzzing is automated testing that supplies malformed, unexpected or random inputs to a program or API to discover crashes, errors and security-relevant behaviour.

## Why it matters

It finds bugs humans do not think to test and complements manual reasoning. In web testing it is how you discover hidden parameters, routes and injection points.

## Core concepts

- **Input generation**: wordlists, mutation, grammar-based.
- **Oracles**: how you detect interesting results (status, length, time, errors).
- **Coverage**: more code reached, more bugs.
- **Rate and scope**: respect rules of engagement.
- **Triage**: de-duplicate and reproduce.

## How it works

1. Pick the target and entry point.
2. Choose or build an input set.
3. Run with sensible rate and filters.
4. Compare responses to a baseline.
5. Reproduce interesting hits manually.

## Worked example

Use `ffuf` against a local app to discover hidden paths with a small wordlist, filter responses by size, and follow up on the odd one manually.

## Attack scenarios

Fuzzing finds unvalidated parameters and parser edge cases that lead to injection or crashes.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Input validation, robust parsers, rate limiting, fuzzing in your own CI, monitoring for abnormal request patterns.

## Revision questions

- What is an oracle in fuzzing?
- Why filter and baseline responses?
