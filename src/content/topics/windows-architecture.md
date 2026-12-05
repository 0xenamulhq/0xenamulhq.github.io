---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "Windows architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 228,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "nt-kernel",
    "windows-services",
    "lsass",
    "windows-registry",
    "uac"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Windows internals overview",
      "url": "https://learn.microsoft.com/windows/win32/",
      "kind": "official"
    },
    {
      "title": "HackTricks: Windows / AD methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Windows is layered: applications on top, system services and APIs in the middle, and the kernel at the bottom with the hardware. Knowing the layers tells you where security decisions are made.

## Definition

Windows architecture is the design of the OS: user mode (applications, subsystems, services) and kernel mode (the NT executive, kernel, drivers and hardware abstraction), separated by privilege boundaries.

## Why it matters

Privilege escalation, credential theft and defence all revolve around which component enforces which boundary (tokens, ACLs, UAC, LSASS).

## Core concepts

- **User mode vs kernel mode**: the main privilege boundary.
- **Processes and tokens**: each process has a security context.
- **Security Reference Monitor**: checks access against ACLs.
- **Services**: long-running background processes.
- **Drivers**: kernel-mode code with full power.

## How it works

1. A process requests an object (file, key, process).
2. The kernel's access check compares the token with the object's ACL.
3. Access is granted or denied.
4. Auditing may record the outcome.

## Worked example

Open Process Explorer or `tasklist /v` in a lab and note which processes run as SYSTEM, a service account or your user. Each line is a separate security context.

## Attack scenarios

Attacks target the boundaries: user to kernel (drivers, kernel bugs), user to SYSTEM (services, tokens), and identity theft (LSASS).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch the kernel and drivers, restrict driver loading, least-privilege services, protected processes, virtualisation-based security.

## Revision questions

- What separates user mode from kernel mode?
- Which component checks ACLs?
