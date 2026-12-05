---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "Storage devices",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 6,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "filesystems",
    "computer-architecture",
    "ram-rom-and-cache"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "lsblk",
    "df",
    "du"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Sleuth Kit documentation (forensics)",
      "url": "https://github.com/sleuthkit/sleuthkit",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Storage keeps data when power is off: hard drives, SSDs, USB sticks. How data sits on them matters for security and forensics.

## Definition

Persistent storage devices (HDD, SSD/NVMe, removable) organised into partitions with filesystems, accessed via controllers and block devices.

## Why it matters

Disk encryption, secure deletion and forensics depend on storage behaviour (wear levelling, slack space, unallocated blocks).

## Core concepts

- **Block devices and partitions**.
- **HDD vs SSD**.
- **Partition tables (MBR/GPT)**.
- **Encryption (LUKS/BitLocker)**.
- **Secure erase**.

## How it works

1. OS sees a block device.
2. Partition table maps regions.
3. Filesystem organises files.
4. Controller reads/writes blocks.

## Worked example

`lsblk` and `df -h` in a lab to map devices, partitions and mount points.

## Attack scenarios

Stolen unencrypted disks expose data; deleted files persist until overwritten.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Full-disk encryption, secure erase, physical controls.

## Revision questions

- Why is deleting a file not erasing it?
- What does full-disk encryption protect against?
