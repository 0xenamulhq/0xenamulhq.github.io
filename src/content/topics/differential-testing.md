---
{
  "domain": "b22-security-research-methodology",
  "subject": "Analysis techniques",
  "title": "Differential testing",
  "difficulty": "research",
  "importance": "recommended",
  "tier": "compact",
  "order": 546,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "fuzzing",
    "http-request-smuggling",
    "vulnerability-identification",
    "dynamic-analysis"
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
      "title": "PortSwigger Web Security Academy: Request smuggling research and labs",
      "url": "https://portswigger.net/web-security/request-smuggling",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Differential testing",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "PortSwigger Research",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Send the same input to two systems and look for differences. A difference means one of them is wrong, or that they disagree, and disagreement is where bugs live.

## Definition

Differential testing compares the behaviour of multiple implementations (or versions) on identical inputs to detect inconsistencies that indicate bugs or exploitable parsing discrepancies.

## Why it matters

Many web vulnerabilities are parser disagreements (front end vs back end, cache vs origin, validator vs consumer). Differential testing finds them systematically.

## Core concepts

- **Two or more implementations**: proxy and origin, old and new version.
- **Same input, compared output**.
- **Normalisation differences**: URL, headers, encodings.
- **Oracle**: any difference worth investigating.
- **Safe testing**: on lab or in-scope systems.

## How it works

1. Pick two components that should agree.
2. Craft inputs that exercise ambiguity.
3. Compare responses and behaviour.
4. Investigate differences.
5. Assess security impact.

## Worked example

Compare how a lab proxy and its origin treat an ambiguous URL encoding. If the proxy blocks `/admin` but the origin decodes and serves `%2e%2e` paths, that disagreement is the finding.

## Attack scenarios

Parser discrepancies drive request smuggling, cache poisoning, WAF bypass and path-traversal bypass.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Normalise at one layer, keep parsers consistent, reject ambiguous input, test your own stack differentially.

## Revision questions

- What does a difference between two parsers suggest?
- Name two vulnerability classes based on discrepancies.
