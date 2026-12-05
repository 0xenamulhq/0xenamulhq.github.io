---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Conditions and loops",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 81,
  "prerequisites": [
    "variables-and-data-types"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "programming-fundamentals",
    "functions",
    "algorithms"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Conditions let a program choose; loops let it repeat. Together they make logic.

## Definition

`if/else`, `switch`, `for`, `while` and break/continue control which statements run and how often.

## Why it matters

Logic bugs live here: missing else cases, off-by-one loops, and infinite loops (denial of service). Authorization checks are conditions.

## Core concepts

- **Boolean logic**.
- **Branching**.
- **Loop bounds**.
- **Short-circuiting**.
- **Early returns**.

## How it works

1. Evaluate a condition.
2. Run the matching branch.
3. Loop re-evaluates its condition each pass.
4. Exit when the condition fails.

## Worked example

Write a loop that checks 5 login attempts then locks; think about what happens if the counter resets on each request.

## Attack scenarios

A missing `else` can grant access by default; an off-by-one loop can overrun a buffer.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Deny by default, careful bounds, tests at the edges.

## Revision questions

- What is an off-by-one error?
- Why deny by default?
