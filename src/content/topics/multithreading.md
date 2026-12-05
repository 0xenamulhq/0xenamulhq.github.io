---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Data and communication",
  "title": "Multithreading",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 95,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "processes-and-threads",
    "asynchronous-programming",
    "race-conditions",
    "sockets"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Python documentation",
      "url": "https://docs.python.org/3/",
      "kind": "official"
    },
    {
      "title": "PortSwigger Web Security Academy: Race conditions labs",
      "url": "https://portswigger.net/web-security/race-conditions",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Multithreading runs several tasks at once inside one program. It is fast, and a rich source of subtle bugs.

## Definition

Concurrent execution via threads sharing memory, requiring synchronisation (locks, atomics) to be correct.

## Why it matters

Race conditions (TOCTOU, double-spend, limit overruns) arise from missing synchronisation and are a key web bug class ([Race conditions](../topics/race-conditions/)).

## Core concepts

- **Threads and shared state**.
- **Locks and atomics**.
- **Race conditions**.
- **Deadlocks**.
- **Thread pools**.

## How it works

1. Program spawns threads.
2. They access shared data.
3. Without locks, interleavings differ per run.
4. Locks serialise critical sections.

## Worked example

Write a two-thread counter increment without a lock, run many times and watch it miscount.

## Attack scenarios

Parallel requests exploit check-then-act gaps (redeem a coupon twice).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Atomic database operations, unique constraints, locks, idempotency keys.

## Revision questions

- What is a race condition?
- How does a unique constraint help?
