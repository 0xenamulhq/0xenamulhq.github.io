---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "Memory management",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 14,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "virtual-memory",
    "ram-rom-and-cache",
    "processes-and-threads",
    "memory-management-in-programming"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "free"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: proc(5) memory files",
      "url": "https://man7.org/linux/man-pages/man5/proc.5.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The OS hands each process memory, takes it back, and keeps processes out of each other's way.

## Definition

Allocation, paging, swapping, protection and reclamation of memory by the OS and runtime.

## Why it matters

Memory safety flaws (overflows, use-after-free) are a major vulnerability class and memory handling affects secrets exposure.

## Core concepts

- **Stack and heap**.
- **Paging and swap**.
- **Protection bits**.
- **Allocation and free**.
- **Out-of-memory handling**.

## How it works

1. Process requests memory.
2. Kernel assigns pages.
3. Pages may be swapped out.
4. Memory is freed on exit.

## Worked example

Check `/proc/<pid>/status` for a process and note virtual vs resident memory.

## Attack scenarios

Use-after-free and overflow bugs in native code lead to code execution.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Memory-safe languages, bounds checking, hardened allocators, sanitiser tools in testing.

## Revision questions

- Stack vs heap?
- What is a use-after-free?
