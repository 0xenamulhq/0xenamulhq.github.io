---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Functions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 82,
  "prerequisites": [
    "conditions-and-loops"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "programming-fundamentals",
    "object-oriented-programming",
    "exception-handling",
    "testing"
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

A function is a named, reusable block of code that takes input and returns output.

## Definition

Reusable units with parameters, return values, scope and (in some languages) recursion and first-class status.

## Why it matters

Security checks belong in functions called on every path; an unchecked alternative function is a classic bypass. Tracing data across functions is whitebox skill.

## Core concepts

- **Parameters and returns**.
- **Scope**.
- **Pure vs side-effecting**.
- **Recursion**.
- **Callbacks**.

## How it works

1. Caller passes arguments.
2. Function runs in its own scope.
3. Returns a value.
4. Caller continues.

## Worked example

Wrap an input check in a function `is_valid_username()` and use it everywhere; then find a code path that forgets to call it.

## Attack scenarios

Inconsistent use of validation functions leaves some paths unprotected.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Central validation and authorisation functions, code review for call coverage.

## Revision questions

- Why centralise checks?
- What is recursion?
