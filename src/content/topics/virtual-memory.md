---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "Virtual memory",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 5,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "memory-management",
    "ram-rom-and-cache",
    "kernel-and-user-mode",
    "processes-and-threads"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "free"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: mmap(2)",
      "url": "https://man7.org/linux/man-pages/man2/mmap.2.html",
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

Each process sees its own private address space. The OS and hardware secretly map those addresses to real RAM, keeping programs apart.

## Definition

Virtual memory maps per-process virtual addresses to physical memory via page tables, enabling isolation, swapping and memory protection.

## Why it matters

Isolation between processes and between user and kernel depends on it; ASLR randomises layout to hinder exploitation.

## Core concepts

- **Page tables**.
- **Pages and faults**.
- **Permissions per page**: read, write, execute.
- **Swap**.
- **ASLR**.

## How it works

1. Process uses a virtual address.
2. MMU translates through page tables.
3. Missing page causes a fault; OS loads it.
4. Permission violations raise errors.

## Worked example

On Linux read `/proc/self/maps` for a process and identify stack, heap and library regions with their permissions.

## Attack scenarios

Memory-corruption exploits fight page permissions (NX) and layout randomisation (ASLR).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enable NX and ASLR, keep swap encrypted, patch kernel memory bugs.

## Revision questions

- What does the MMU do?
- How does ASLR help?
