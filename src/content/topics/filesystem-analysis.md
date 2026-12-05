---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Filesystem analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 328,
  "prerequisites": [
    "filesystems"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "disk-imaging",
    "deleted-file-recovery",
    "windows-artifacts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [
    "autopsy"
  ],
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

Filesystem analysis reads a disk image's structure directly to recover files, metadata and history the OS wouldn't normally show.

## Definition

Parsing filesystem structures (MFT, inodes, journals) to recover file metadata, timestamps and content beyond what a mounted view offers.

## Why it matters

Timestamps and metadata recovered this way often answer 'when did this happen' more reliably than any application log.

## Core concepts



## How it works

1. Load the disk image into a filesystem-analysis tool.
2. Parse the filesystem structure (MFT/inode table).
3. Extract file metadata and timestamps.
4. Cross-reference with other evidence.

## Worked example

Open a sample disk image in Autopsy and review the timeline view built from file timestamps.

## Attack scenarios

MACB timestamps (modified/accessed/changed/born) can be deliberately altered by an attacker (timestomping), so cross-checking matters.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Cross-check timestamps against independent sources (logs, network evidence) rather than trusting them alone.

## Revision questions

- What are MACB timestamps?
- Why cross-check timestamps against other evidence?
