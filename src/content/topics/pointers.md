---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Pointers",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 88,
  "prerequisites": [
    "memory-management-in-programming"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "memory-management-in-programming",
    "cpu-registers",
    "arrays-and-strings"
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
      "title": "CWE-476: NULL pointer dereference",
      "url": "https://cwe.mitre.org/data/definitions/476.html",
      "kind": "standard"
    },
    {
      "title": "HackTricks: Pointers and memory",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A pointer holds the address of data rather than the data itself. Powerful, and easy to misuse.

## Definition

Variables storing memory addresses, used for dynamic data, arrays and function pointers in C/C++ (and similar references elsewhere).

## Why it matters

Dangling, null and wild pointers cause crashes and exploitable corruption; function pointers are common targets for control-flow hijack.

## Core concepts

- **Address-of and dereference**.
- **Pointer arithmetic**.
- **Null and dangling pointers**.
- **Function pointers**.
- **Ownership**.

## How it works

1. Take an address.
2. Store it in a pointer.
3. Dereference to read/write.
4. Release; pointer becomes dangling.

## Worked example

Print an array element's address and a pointer to it in C and step the pointer by one to see arithmetic scale by element size.

## Attack scenarios

Corrupted pointers redirect execution or reveal memory.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Smart pointers, bounds checks, avoid raw arithmetic on untrusted data, hardening flags.

## Revision questions

- What is a dangling pointer?
- Why are function pointers attractive targets?
