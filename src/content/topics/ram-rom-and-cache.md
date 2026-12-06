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
  "depth": "deep",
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
  "lastReviewed": "2026-12-06"
}
---
## In plain words

RAM is fast, temporary memory; ROM keeps firmware permanently; cache is tiny, ultra-fast memory near the CPU that hides RAM's slowness.

## Definition

The memory hierarchy: registers, L1-L3 cache, RAM (volatile), ROM/flash (non-volatile firmware) and storage, trading speed against size and persistence.

## Why it matters

Memory contents (keys, passwords) are targets in forensics and attacks; caches enable timing side channels.

## Mental model

RAM forgets the instant power drops; ROM/flash remembers through a power-off; cache is a tiny, blazing-fast waiting room next to the CPU so it doesn't have to walk all the way to RAM for data it just used.

## Deep dive

The practical security relevance of this hierarchy is almost entirely about volatility and locality. Because RAM is volatile, memory forensics (covered elsewhere) has a narrow window — anything not captured before power loss is gone, which is why incident responders are trained to image RAM before pulling the plug. A cold-boot attack exploits the fact that RAM doesn't lose its contents instantly: physically cooling RAM chips and transferring them to another machine can recover encryption keys that were resident in memory moments before, even after a reboot — a reminder that 'power off' is not an instant, clean wipe. Cache introduces a different class of risk: because cache behaviour (hits vs misses) takes measurably different amounts of time, an attacker who can precisely time operations on shared hardware can sometimes infer information about another process's memory access patterns (the basis of cache-timing side-channel attacks, the same family as Spectre/Meltdown) — security boundaries that look airtight at the software level can leak through a shared physical cache.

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

## Whitebox: source to sink

```text
Conceptual demonstration, not exploit code:

1. Process A holds a secret value in memory and performs a lookup
   whose memory-access pattern depends on that secret.
2. Process B, sharing the same CPU cache, repeatedly times its own
   accesses to the same cache lines.
3. Cache hits are measurably faster than cache misses.
4. By observing which of its own accesses were fast (cache hit,
   meaning Process A recently touched that line) vs slow, Process B
   can infer bits of Process A's secret-dependent access pattern —
   without ever reading Process A's memory directly.
```

## Practise this (labs, in order)

1. Run `free -h` on a lab VM and discuss what a memory image taken at that moment would (and wouldn't) reveal.
2. Read a plain-language explainer of the Meltdown/Spectre disclosure to connect cache timing theory to a real, patched vulnerability class.

## Chains

A disk-encryption key held only in RAM, recovered via a cold-boot attack on a device seized while still powered on, turns 'the disk is encrypted' into 'the disk is readable' — the chain runs entirely through the volatility property of RAM, not through breaking the encryption algorithm itself.

## Study real reports

Read a plain-language summary of the 2018 **Meltdown and Spectre** disclosures (search "Meltdown Spectre vulnerability" on a reputable security-news source) — both are textbook examples of a hardware-level memory/cache property becoming an exploitable information leak.

## Interview questions

1. Why does a cold-boot attack work despite RAM being 'volatile'?
2. In one sentence, what is a cache-timing side channel?
3. Why do incident responders image memory before powering off a compromised machine?

## Revision questions

- RAM vs ROM?
- Why does cache exist?
