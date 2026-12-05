---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "Operating system architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 9,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kernel-and-user-mode",
    "system-calls",
    "linux-architecture",
    "windows-architecture"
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

An OS shares the machine between programs safely: it schedules CPU time, hands out memory, controls files and devices, and enforces who may do what.

## Definition

Operating system structure: kernel (monolithic, microkernel or hybrid), system call interface, process/memory/file/device managers and user-space services.

## Why it matters

Every access-control and isolation concept rests on OS design.

## Core concepts

- **Kernel types**.
- **System calls**.
- **Process and memory management**.
- **File systems and drivers**.
- **Security reference monitor/permissions**.

## How it works

1. App requests a resource.
2. OS checks permission.
3. Kernel performs the operation.
4. Result returns.

## Worked example

Compare how Linux and Windows expose files, processes and users in your labs.

## Attack scenarios

Kernel and driver bugs break the whole model.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Minimise kernel attack surface, patch, apply least privilege.

## Revision questions

- Monolithic vs microkernel?
- Why mediate all access in the kernel?
