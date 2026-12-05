---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "Windows Registry",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 230,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "registry-permissions",
    "windows-architecture",
    "windows-services"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: About the registry",
      "url": "https://learn.microsoft.com/windows/win32/sysinfo/registry",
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

The registry is Windows' settings database. Almost everything configurable lives there, including how services start.

## Definition

A hierarchical database of keys and values storing configuration for the OS, services, applications and users, organised in hives such as `HKLM` and `HKCU`.

## Why it matters

Persistence, service configuration and many privilege issues involve registry keys, so reading and securing it is core to Windows security.

## Core concepts

- **Hives**: HKLM (machine), HKCU (user).
- **Keys and values**: paths and typed data.
- **ACLs**: permissions per key.
- **Autorun keys**: start programs at boot or logon.
- **SAM/SECURITY/SYSTEM**: sensitive hives.

## How it works

1. Components read settings at start or on demand.
2. Changes take effect immediately or on restart.
3. ACLs decide who can modify.
4. Auditing records access if enabled.

## Worked example

In a lab, open the Run key under `HKCU` and `HKLM` and list the entries; unknown items are worth investigating.

## Attack scenarios

Attackers add autorun entries for persistence and modify service keys to alter execution.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Restrict key permissions, audit changes, application allowlisting, review autorun locations regularly.

## Revision questions

- What are the two main run locations?
- Why audit registry changes?
