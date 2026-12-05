---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Deleted file recovery",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 329,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "filesystem-analysis",
    "disk-imaging"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Deleting a file usually just removes its directory entry; the data often remains until overwritten.

## Definition

Recovering files whose directory entries were removed but whose data blocks persist, via file carving or filesystem metadata.

## Why it matters

Attackers who 'delete' evidence of their tools often leave it fully recoverable, which is a common source of case-breaking evidence.

## Core concepts

- **Directory entry vs data blocks**.
- **File carving by signature**.
- **Partial/fragmented recovery**.
- **Overwritten vs intact data**.
- **Carving tools**.

## How it works

1. File is deleted (directory entry removed).
2. Data blocks remain until overwritten.
3. A carving tool scans for file signatures.
4. Recoverable files are extracted and reviewed.

## Worked example

Delete a test file on a lab VM's disk image and attempt to recover it with a carving tool before anything else writes to that space.

## Attack scenarios

An attacker deleting their toolkit right before shutdown is often still fully recoverable from the image.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Act quickly to image media before more writes occur, understand carving limitations on fragmented files.

## Revision questions

- Why does deleting a file not erase its data immediately?
- What limits file carving's success?
