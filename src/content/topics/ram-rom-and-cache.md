---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "RAM, ROM and cache",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 4,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "computer-architecture",
    "virtual-memory",
    "memory-management",
    "storage-devices"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "free"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: fundamentals modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

RAM is fast, temporary memory; ROM keeps firmware permanently; cache is tiny, ultra-fast memory near the CPU that hides RAM's slowness.

## Definition

The memory hierarchy: registers, L1-L3 cache, RAM (volatile), ROM/flash (non-volatile firmware) and storage, trading speed against size and persistence.

## Why it matters

Memory contents (keys, passwords) are targets in forensics and attacks; caches enable timing side channels.

## Core concepts

- **Volatility**: RAM loses power, ROM does not.
- **Cache levels**.
- **Locality of reference**.
- **Memory forensics**.
- **Cold boot and DMA risks**.

## How it works

1. CPU asks for data.
2. Cache is checked first.
3. On a miss, RAM supplies it.
4. Writes eventually reach storage.

## Worked example

`free -h` shows RAM use; discuss what a memory capture would reveal on a running machine.

## Attack scenarios

Secrets linger in RAM; cache timing can leak data between processes.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Clear secrets after use, full-disk and memory protections, patch side-channel mitigations.

## Revision questions

- RAM vs ROM?
- Why does cache exist?
