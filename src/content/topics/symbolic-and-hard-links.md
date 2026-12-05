---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Symbolic and hard links",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 27,
  "prerequisites": [
    "files-and-directories"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "files-and-directories",
    "linux-filesystem-hierarchy",
    "file-permissions"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ln",
    "readlink",
    "realpath",
    "ls"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: ln(1)",
      "url": "https://man7.org/linux/man-pages/man1/ln.1.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A link is another name for a file. A symbolic link is a pointer by name; a hard link is a second name for the same data.

## Definition

Symlinks store a path and may dangle; hard links are directory entries pointing at the same inode and cannot cross filesystems.

## Why it matters

Link handling is a classic source of security bugs (symlink attacks in temp files, privileged programs following links).

## Core concepts

- **Inodes**.
- **Symlink vs hardlink**.
- **Dangling links**.
- **Protected symlinks/hardlinks sysctls**.
- **Race conditions with links**.

## How it works

1. Create with `ln` or `ln -s`.
2. Open follows symlinks by default.
3. Hard links share data and permissions.
4. Deleting one name leaves the data if others exist.

## Worked example

Create a file, a hard link and a symlink in a lab and compare `ls -li` inode numbers.

## Attack scenarios

A privileged program writing to a predictable temp path can be tricked via a symlink to overwrite or reveal something else.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use secure temp creation, `O_NOFOLLOW`, enable kernel link protections.

## Revision questions

- Hard vs symbolic link?
- Why are temp files risky?
