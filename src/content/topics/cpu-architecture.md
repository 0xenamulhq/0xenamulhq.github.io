---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "CPU architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 1,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cpu-registers",
    "alu-and-control-unit",
    "computer-architecture",
    "virtual-memory"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "lscpu"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Intel and AMD architecture manuals (concepts)",
      "url": "https://github.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The CPU is the engine that executes instructions, billions per second, using a small set of ultra-fast storage cells called registers.

## Definition

CPU architecture defines the instruction set, registers, privilege levels, pipelines, caches and execution features (x86-64, ARM).

## Why it matters

Exploit development, reverse engineering and malware analysis require understanding instruction sets, registers and privilege rings.

## Core concepts

- **Instruction set architecture (ISA)**.
- **Registers and flags**.
- **Privilege rings**: kernel vs user.
- **Pipelines and speculation**.
- **Caches**.

## How it works

1. Fetch an instruction.
2. Decode it.
3. Execute (ALU/memory access).
4. Write back and move on.

## Worked example

`lscpu` shows architecture, cores and cache sizes; relate them to what you learned.

## Attack scenarios

Speculative execution flaws (Spectre-class) leak data across boundaries.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply microcode and OS mitigations, isolate sensitive workloads.

## Revision questions

- What is an ISA?
- Why do privilege rings exist?
