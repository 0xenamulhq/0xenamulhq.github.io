---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Linux service misconfiguration",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 265,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "services-and-systemd",
    "writable-directories",
    "linux-privilege-escalation-concepts",
    "cron-job-misconfiguration"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "systemctl",
    "ps"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux privilege escalation: services",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "man7: systemd.service",
      "url": "https://man7.org/linux/man-pages/man5/systemd.service.5.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Services start at boot, often as root. If a normal user can edit a service's unit file, its binary or something it loads, they influence what root runs.

## Definition

Weak permissions or configuration on Linux services: writable unit files, writable service binaries or directories, services running as root unnecessarily, and exposed local sockets.

## Why it matters

Services are long-lived and privileged; a small permission mistake gives lasting escalation. They are a staple of Linux hardening reviews.

## Core concepts

- **Unit files**: `/etc/systemd/system` and vendor directories.
- **ExecStart paths**: what actually runs.
- **Service user**: root vs dedicated user.
- **Sandboxing options**: `ProtectSystem`, `NoNewPrivileges`.
- **Sockets and ports**: local services trusting local users.

## How it works

1. List services and their unit files.
2. Check ownership and permissions of unit, binary and directories.
3. Check the service user and sandbox settings.
4. Look for local-only interfaces that trust callers.

## Worked example

A lab unit file is group-writable by `users`. Anyone in the group could change `ExecStart`. Fix: root-owned 644, binary under a root-owned directory, run as a dedicated user.

## Attack scenarios

Local users alter service execution to gain root or persistence; poorly protected local sockets let one user act for another.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Root-owned unit files and binaries, least-privilege service users, systemd sandboxing, monitor changes, patch services.

## Revision questions

- Why does the service user matter?
- Which systemd options reduce blast radius?
