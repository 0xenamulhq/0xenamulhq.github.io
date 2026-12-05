---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "Filesystems",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 13,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "storage-devices",
    "ntfs",
    "linux-filesystem-hierarchy",
    "file-permissions"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "mount",
    "df",
    "lsblk"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: mount(8)",
      "url": "https://man7.org/linux/man-pages/man8/mount.8.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A filesystem is the organisation scheme that turns raw disk blocks into named files and folders.

## Definition

Structures and rules (ext4, XFS, NTFS, FAT, APFS) for storing files, metadata, permissions and journals on block devices.

## Why it matters

Permissions, links, journaling and deleted-data behaviour differ by filesystem and matter for security and forensics.

## Core concepts

- **Inodes/MFT**.
- **Permissions and ACLs**.
- **Journaling**.
- **Mount options**: `noexec`, `nosuid`, `ro`.
- **Deleted data**.

## How it works

1. Device is formatted.
2. Filesystem is mounted.
3. Path lookups traverse directories.
4. Reads/writes go through the block layer.

## Worked example

`mount | column -t` and `df -T` in a lab to see filesystem types and mount options on each mount.

## Attack scenarios

Misconfigured mounts allow executing SUID files from untrusted media.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use `noexec,nosuid,nodev` on untrusted mounts, encrypt sensitive volumes.

## Revision questions

- What do `noexec` and `nosuid` do?
- What is journaling?
