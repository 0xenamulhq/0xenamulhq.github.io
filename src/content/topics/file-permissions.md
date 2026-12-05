---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "File permissions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 16,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-users-and-groups",
    "suid-sgid-and-sticky-bit",
    "ownership-and-permissions",
    "windows-acl"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "chmod",
    "chown",
    "ls",
    "stat",
    "umask",
    "getfacl",
    "setfacl"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: chmod(1)",
      "url": "https://man7.org/linux/man-pages/man1/chmod.1.html",
      "kind": "official"
    },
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

Permissions decide who may read, write or run each file. Get them wrong and anyone can.

## Definition

The Unix permission model: owner, group, others, with read/write/execute bits, plus special bits, ACLs and umask defaults.

## Why it matters

Overly broad permissions are among the most common findings and the root of many escalations.

## Core concepts

- **rwx and octal**.
- **Owner/group/other**.
- **umask**.
- **ACLs**.
- **Directories need execute to traverse**.

## How it works

1. Kernel compares process UID/GID to file owner/group.
2. Chooses the applicable permission set.
3. Grants or denies the operation.
4. ACLs refine it.

## Worked example

Create a file, set `chmod 640`, then test access as another user to see which bits matter.

## Attack scenarios

World-writable files and readable secrets give easy escalation and disclosure.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege permissions, restrictive umask, audit with `find -perm`.

## Revision questions

- What does `chmod 750` mean?
- Why does a directory need `x`?
