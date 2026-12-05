---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "Computer architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 0,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cpu-architecture",
    "ram-rom-and-cache",
    "storage-devices",
    "operating-system-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "lscpu",
    "free",
    "lsblk"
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
    },
    {
      "title": "Microsoft Learn: Windows hardware and OS concepts",
      "url": "https://learn.microsoft.com/windows/win32/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A computer is a processor that runs instructions, memory that holds them, storage that keeps data, and input/output that connects to the world. Everything else is built on that.

## Definition

Computer architecture is the organisation of CPU, memory hierarchy, storage, buses and I/O devices, and how software instructions map onto them.

## Why it matters

Security issues (buffer overflows, side channels, firmware attacks) only make sense once you know what lives where and who may touch it.

## Core concepts

- **CPU**: fetches, decodes, executes instructions.
- **Memory hierarchy**: registers, cache, RAM, storage.
- **Buses and I/O**.
- **Firmware**: BIOS/UEFI.
- **OS on top**: manages shared hardware.

## How it works

1. Program and data sit in storage.
2. The OS loads them into RAM.
3. The CPU executes instructions, using cache and registers.
4. Results are written back to RAM and storage.

## Worked example

Run `lscpu`, `free -h` and `lsblk` in a Linux lab and match each output to a hardware component.

## Attack scenarios

Memory-corruption bugs, firmware tampering and CPU side channels all target these layers.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch firmware and microcode, memory-safe languages, hardware isolation features.

## Revision questions

- Name the memory hierarchy from fastest to slowest.
- Which component loads programs into RAM?
