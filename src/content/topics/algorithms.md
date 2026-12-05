---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Algorithms",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 85,
  "prerequisites": [
    "data-structures"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "data-structures",
    "conditions-and-loops",
    "fuzzing"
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

An algorithm is a recipe: clear steps to solve a problem. Good ones are correct and efficient.

## Definition

Finite procedures for computation (searching, sorting, hashing, graph traversal) analysed by correctness and complexity.

## Why it matters

Algorithmic complexity creates denial-of-service (ReDoS, quadratic parsing); crypto and hashing choices are algorithm choices.

## Core concepts

- **Correctness**.
- **Big-O complexity**.
- **Search and sort**.
- **Graph traversal**.
- **Hashing**.

## How it works

1. Define the problem.
2. Choose or design the steps.
3. Analyse cost.
4. Test edge cases.

## Worked example

Compare linear and binary search timings on a large list in Python to feel the difference between O(n) and O(log n).

## Attack scenarios

Algorithmic complexity attacks make a small input cost huge CPU.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Bound input sizes, avoid pathological algorithms on untrusted input.

## Revision questions

- What is algorithmic complexity DoS?
- Why does Big-O matter for security?
