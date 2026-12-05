---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Packing",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 343,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "malware-static-analysis",
    "malware-classification"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "binwalk"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: forensics",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Packing compresses or encrypts a binary's real code and unpacks it only at runtime, to defeat static analysis and signatures.

## Definition

Wrapping an executable so its real code is hidden on disk and only reconstructed in memory when run, often alongside anti-debugging tricks.

## Why it matters

A packed sample looks like near-random data to a disassembler until it's unpacked, which is why static analysis alone often isn't enough.

## Core concepts

- **Packers/crypters**.
- **Entropy as a packing signal**.
- **Runtime self-unpacking**.
- **Anti-debugging alongside packing**.
- **Unpacking approaches**.

## How it works

1. Binary is compressed/encrypted by the packer at build time.
2. On execution, a small stub unpacks the real code into memory.
3. Execution jumps to the now-unpacked code.
4. Analysts must dump memory post-unpacking to analyse the real payload.

## Worked example

Check the entropy of a sample file's sections (high entropy across most of the file is a packing indicator) using a hex/PE viewer, without attempting to unpack malware yourself.

## Attack scenarios

Legitimate packers (for size/IP protection) and malicious ones look similar at a glance, so packing alone isn't proof of malice.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Combine packing detection with other indicators, dump and analyse memory post-unpack in a safe sandbox.

## Revision questions

- What entropy pattern suggests packing?
- Why isn't packing alone proof of malicious intent?
