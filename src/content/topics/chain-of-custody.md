---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Chain of custody",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 326,
  "prerequisites": [
    "evidence-collection"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "evidence-collection",
    "reporting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-86: Guide to Integrating Forensic Techniques",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final",
      "kind": "standard"
    },
    {
      "title": "SANS: Digital forensics and incident response",
      "url": "https://www.sans.org/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Chain of custody is the unbroken, documented record of who handled evidence and when, proving it wasn't tampered with.

## Definition

A log tracking every person who accessed, transferred or analysed a piece of evidence, with dates, purposes and signatures.

## Why it matters

A gap in the chain can get evidence thrown out or its conclusions dismissed, regardless of how solid the technical findings are.

## Core concepts

- **Who/what/when/where for every transfer**.
- **Sealed storage**.
- **Access logging**.
- **Hash verification at each handoff**.
- **Legal admissibility**.

## How it works

1. Evidence is collected and logged.
2. Each transfer is documented with signatures.
3. Hashes are re-verified at each handoff.
4. The complete log accompanies any report.

## Worked example

Design a simple chain-of-custody log template (fields: item, handler, date/time, purpose, hash) for your own lab evidence handling.

## Attack scenarios

An unexplained gap of even a few hours in the log can be enough to challenge the evidence's integrity.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Log every single handoff without exception, re-verify hashes at each step.

## Revision questions

- Why re-verify hashes at each handoff?
- What happens if there's a gap in the chain?
