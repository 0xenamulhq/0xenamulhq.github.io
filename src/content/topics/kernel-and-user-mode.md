---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "Kernel and user mode",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 10,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "system-calls",
    "operating-system-architecture",
    "virtual-memory",
    "cpu-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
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

User programs run with limited power; the kernel runs with full power. The CPU enforces the line between them.

## Definition

CPU privilege modes: kernel mode (ring 0) with full access and user mode (ring 3) restricted; transitions occur via system calls and interrupts.

## Why it matters

Privilege escalation to kernel mode defeats nearly all protections.

## Core concepts

- **Rings**.
- **System calls**.
- **Interrupts and exceptions**.
- **Protected memory**.
- **Drivers in kernel mode**.

## How it works

1. App runs in user mode.
2. It issues a system call.
3. CPU switches to kernel mode.
4. Kernel returns to user mode.

## Worked example

Use `strace` (where available) on a lab command to watch its system calls cross the boundary.

## Attack scenarios

Kernel vulnerabilities and vulnerable drivers allow user code to gain kernel mode.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch kernel/drivers, restrict driver loading, enable protections like SMEP/SMAP.

## Revision questions

- What switches the CPU into kernel mode?
- Why are drivers risky?
