---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "NTFS",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 231,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-acl",
    "windows-architecture",
    "file-permissions"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: NTFS overview",
      "url": "https://learn.microsoft.com/windows-server/storage/file-server/ntfs-overview",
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

NTFS is the Windows file system. Besides storing files it enforces permissions, supports encryption and has some quirks that matter for security.

## Definition

NTFS is Windows' journaling file system that supports ACL-based permissions, alternate data streams, encryption (EFS), compression, links and auditing.

## Why it matters

File permissions, hidden data in streams and link behaviour are common in reviews and in forensics.

## Core concepts

- **ACLs on files and folders**: per-principal rights.
- **Inheritance**: permissions flow down.
- **Alternate data streams**: extra data attached to a file.
- **Links and junctions**: aliases that change paths.
- **EFS and BitLocker**: encryption options.

## How it works

1. A file operation arrives with a token.
2. NTFS evaluates the ACL.
3. Access is granted or denied.
4. Audit logs may record it.

## Worked example

In a lab, list ACLs with `icacls` on a folder and notice inherited entries; then view alternate streams with `dir /r`.

## Attack scenarios

Streams can hide data; weak folder ACLs expose configs and binaries; link tricks can redirect privileged file operations.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege ACLs, disable unneeded inheritance, monitor, encrypt sensitive data, patch link-handling flaws.

## Revision questions

- What is an alternate data stream?
- Why does inheritance matter?
