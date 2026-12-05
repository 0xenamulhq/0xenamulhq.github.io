---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Arrays and strings",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 83,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "variables-and-data-types",
    "memory-management-in-programming",
    "pointers",
    "data-structures"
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

Arrays hold ordered items; strings are sequences of characters. Almost all input is text.

## Definition

Indexed collections and character sequences with lengths, bounds and encodings.

## Why it matters

Out-of-bounds writes, missing terminators and encoding tricks underpin buffer overflows, format-string bugs and filter bypasses.

## Core concepts

- **Indexing and bounds**.
- **Null-terminated vs length-prefixed strings**.
- **Encodings (UTF-8)**.
- **Concatenation and formatting**.
- **Slicing**.

## How it works

1. Allocate storage.
2. Access by index.
3. Language checks or not.
4. Copy and concatenate safely or unsafely.

## Worked example

In Python index past the end and see an exception; in C the same mistake silently corrupts memory (see [Memory management in programming](../topics/memory-management-in-programming/)).

## Attack scenarios

Overflows in C strings, encoding mismatches between validator and consumer (WAF bypass), format-string vulnerabilities.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Bounds-checked APIs, canonicalise before validating, safe formatting functions.

## Revision questions

- Why do C strings cause overflows?
- What is canonicalisation?
