---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Variables and data types",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 80,
  "prerequisites": [
    "programming-fundamentals"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "programming-fundamentals",
    "arrays-and-strings",
    "memory-management-in-programming",
    "pointers"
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

A variable is a named box holding a value. The type says what kind of value: number, text, true/false, list.

## Definition

Named storage with a type (integer, float, string, boolean, array, object) that determines size, operations and conversion rules.

## Why it matters

Type confusion, integer overflow and unexpected coercions cause real vulnerabilities (loose comparison, type juggling, truncation).

## Core concepts

- **Integers and overflow**.
- **Floats and precision**.
- **Strings and encoding**.
- **Booleans and truthiness**.
- **Type conversion and coercion**.

## How it works

1. Declare or assign a value.
2. Language assigns a type (static or dynamic).
3. Operations check or coerce types.
4. Mismatches raise errors or silently convert.

## Worked example

In PHP and Python compare `"0" == false`-style values and see how loose typing changes results; this is how type-juggling authentication bypasses arise.

## Attack scenarios

Loose comparison in PHP, integer wraparound in C and string-vs-number confusion in JavaScript produce bypasses.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Strict comparison, explicit conversion, bounds checks, typed APIs.

## Revision questions

- What is type juggling?
- Why can integer overflow be a security bug?
