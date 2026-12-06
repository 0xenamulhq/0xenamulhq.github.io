---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: essential",
  "title": "C learning path",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 117,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "memory-management",
    "computer-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "C Reference (cppreference)",
      "url": "https://en.cppreference.com/w/c",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

C is the language most memory-corruption vulnerabilities (buffer overflows, use-after-free) are explained in, because it gives the programmer direct, unchecked control over memory — the same control that makes those bugs possible.

## Definition

A learning path for reading and writing enough C to understand memory-safety vulnerabilities: pointers, manual memory management, buffers, and the classic mistakes (unchecked `strcpy`, off-by-one errors) that cause real CVEs.

## Why it matters

Nearly every explanation of a buffer overflow, use-after-free, or format-string vulnerability assumes comfort reading C; without it, that entire vulnerability class stays abstract rather than concrete.

## Core concepts

- **Pointers**: the single concept that unlocks (and complicates) everything else in C.
- **Manual memory management** (`malloc`/`free`): no garbage collector means the programmer is responsible for every allocation's lifetime.
- **Fixed-size buffers**: arrays with no automatic bounds checking — the root cause of classic buffer overflows.
- **Unsafe standard-library functions** (`strcpy`, `gets`, `sprintf`): functions that don't check destination size, a recurring CVE pattern.
- **Compiling and reading compiler warnings**: `-Wall -Wextra` surfaces many of these mistakes before runtime.

## How it works

1. Learn core syntax and pointers via a free tutorial, going slowly — pointers are the concept most people need to revisit.
2. Write small programs doing manual memory management, deliberately checking every `malloc` for a matching `free`.
3. Study the exact function signature of `strcpy` vs `strncpy` and explain why one is considered unsafe.
4. Compile a small program with `-Wall -Wextra -fsanitize=address` and intentionally introduce a buffer overflow to see the sanitizer catch it.
5. Read a public, patched buffer-overflow CVE's diff to see the exact one-line fix (usually a bounds check or a safer function call).

## Worked example

Compile a tiny C program with AddressSanitizer (`gcc -fsanitize=address prog.c`) that intentionally writes one byte past the end of a stack buffer, and read the sanitizer's crash report to see exactly what it caught.

## Attack scenarios

A `strcpy(buffer, user_input)` with no length check on `buffer` is one of the most common, most studied vulnerability patterns in security education precisely because it's also one of the most common patterns in real, shipped code.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why does C require manual memory management, and what risk does that introduce?
- What's unsafe about `strcpy` specifically, compared to `strncpy`?
- Why does compiling with `-fsanitize=address` help catch bugs that compiler warnings alone would miss?
