---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "NT kernel",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 229,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-architecture",
    "windows-kernel-vulnerabilities",
    "windows-services"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Windows kernel-mode overview",
      "url": "https://learn.microsoft.com/windows-hardware/drivers/kernel/",
      "kind": "official"
    },
    {
      "title": "HackTricks: Windows / AD methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The NT kernel is the core of Windows. It schedules code, manages memory and enforces the rules everything else trusts.

## Definition

The NT kernel and executive provide process and thread management, memory management, the object manager, I/O, and security enforcement (Security Reference Monitor) in kernel mode.

## Why it matters

A bug in the kernel or a driver breaks every protection above it, which is why kernel bugs are the most serious local vulnerabilities.

## Core concepts

- **Object manager**: everything is an object with a security descriptor.
- **Executive services**: process, memory, I/O managers.
- **Kernel and HAL**: scheduling and hardware abstraction.
- **Drivers**: extend the kernel.
- **Kernel patch protection and signing**: limit tampering.

## How it works

1. User code calls system APIs.
2. API transitions to kernel mode.
3. Kernel validates and performs the action.
4. Return to user mode.

## Worked example

List loaded drivers in your lab with built-in tools and note which are third-party; each is trusted kernel code and part of the attack surface.

## Attack scenarios

Vulnerable signed drivers or unpatched kernel bugs give code execution at kernel level, bypassing many defences.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Keep Windows and drivers patched, block known-vulnerable drivers, require signed drivers, enable virtualisation-based protections.

## Revision questions

- Why are drivers high-risk?
- What does the object manager do?
