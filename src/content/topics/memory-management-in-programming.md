---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Memory management in programming",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 87,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "pointers",
    "memory-management",
    "arrays-and-strings",
    "variables-and-data-types"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "gcc",
    "gdb"
  ],
  "tools": [],
  "references": [
    {
      "title": "CWE-119: Improper restriction of operations within the bounds of a memory buffer",
      "url": "https://cwe.mitre.org/data/definitions/119.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Memory corruption basics",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Some languages make you manage memory yourself. Forget a check or a free and you get the most dangerous bugs in computing.

## Definition

How programs allocate, use and release memory: stack variables, heap allocation (`malloc/free`, `new/delete`), garbage collection and ownership models.

## Why it matters

Buffer overflows, use-after-free and double-free are classic memory-safety vulnerabilities in C/C++.

## Core concepts

- **Stack and heap**.
- **Manual vs automatic management**.
- **Bounds**.
- **Lifetime and ownership**.
- **Sanitisers**: ASan, Valgrind.

## How it works

1. Allocate memory.
2. Use within bounds.
3. Release exactly once.
4. Never use after release.

## Worked example

Compile a tiny C program with `-fsanitize=address`, trigger an out-of-bounds write on purpose, and read the sanitiser report.

## Attack scenarios

Memory corruption leading to crashes or code execution in native software.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Memory-safe languages, bounds-checked APIs, sanitisers in testing, compiler hardening flags.

## Revision questions

- What is a use-after-free?
- Which tools catch memory bugs in testing?
