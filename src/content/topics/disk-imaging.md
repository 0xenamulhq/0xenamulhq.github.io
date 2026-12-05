---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Disk imaging",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 327,
  "prerequisites": [
    "evidence-collection"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "evidence-collection",
    "filesystem-analysis",
    "deleted-file-recovery"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "dd"
  ],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-86: Guide to Integrating Forensic Techniques",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final",
      "kind": "standard"
    },
    {
      "title": "Sleuth Kit documentation",
      "url": "https://github.com/sleuthkit/sleuthkit",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Disk imaging creates a complete, bit-for-bit copy of a drive so analysis never touches the original.

## Definition

Producing a forensic image (raw/dd, E01) of a storage device, verified by hash, including unallocated space and slack space.

## Why it matters

Working from a verified copy, never the original, is what keeps evidence both intact and legally defensible.

## Core concepts

- **Bit-for-bit copy, not file copy**.
- **Write-blockers**.
- **Hash verification (before/after)**.
- **Image formats (raw, E01)**.
- **Unallocated/slack space**.

## How it works

1. Connect source via a write-blocker.
2. Create the image (e.g. `dd`).
3. Hash both source and image, compare.
4. Work only from the verified image.

## Worked example

In a lab, image a small test disk/USB with `dd` and verify the source and image hashes match exactly.

## Attack scenarios

A file-level copy misses unallocated space, where deleted files and other evidence often still live.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Always hash before and after imaging, use write-blockers, image to a separate clean drive.

## Revision questions

- Why image bit-for-bit instead of copying files?
- What goes in unallocated space that a file copy would miss?
