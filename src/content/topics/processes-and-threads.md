---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "Processes and threads",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 11,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "process-management",
    "virtual-memory",
    "kernel-and-user-mode",
    "signals"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ps",
    "top"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: pthreads(7)",
      "url": "https://man7.org/linux/man-pages/man7/pthreads.7.html",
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

A process is a program with its own memory. Threads are lines of execution inside a process that share that memory.

## Definition

Processes have separate address spaces, resources and credentials; threads within a process share memory and handles, scheduled by the OS.

## Why it matters

Concurrency bugs (race conditions) and credential scope (per-process tokens) are security-relevant.

## Core concepts

- **Process vs thread**.
- **Context switching**.
- **Shared memory and locks**.
- **Process credentials**.
- **IPC**.

## How it works

1. OS creates a process with an address space.
2. Threads are spawned within.
3. Scheduler switches among them.
4. Synchronisation protects shared data.

## Worked example

`ps -eLf | head` shows threads; compare the thread count of a browser to a small utility.

## Attack scenarios

Race conditions (TOCTOU) arise from unsynchronised access ([Race conditions](../topics/race-conditions/)).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Locks and atomic operations, immutable data, careful privilege handling.

## Revision questions

- Process vs thread?
- What causes a race condition?
