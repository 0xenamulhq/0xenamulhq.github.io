---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Timeline analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 333,
  "prerequisites": [
    "filesystem-analysis"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-artifacts",
    "browser-artifacts",
    "filesystem-analysis"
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

A timeline puts every recovered timestamp from every source side by side to reconstruct what happened, in order.

## Definition

Aggregating timestamped events from filesystem metadata, logs, registry, browser history and memory into a single chronological view.

## Why it matters

A single artifact in isolation rarely tells the full story; sequence across sources is what reveals the actual attack narrative.

## Core concepts

- **Super timeline construction**.
- **Normalizing timestamps/timezones**.
- **Event correlation across sources**.
- **Gaps and anti-forensics**.
- **Narrative reconstruction**.

## How it works

1. Extract timestamped events from each artifact source.
2. Normalize them to one timezone/format.
3. Merge into a single chronological timeline.
4. Look for gaps (evidence of deletion/tampering).

## Worked example

Build a simple timeline by hand from three artifact types (a log entry, a file timestamp, a browser-history entry) for a hypothetical scenario, sorted chronologically.

## Attack scenarios

A suspicious gap in an otherwise dense timeline is itself evidence — of either genuine inactivity or deliberate log/timestamp tampering.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Always normalize timezones first, treat timeline gaps as a lead to investigate, not an absence of evidence.

## Revision questions

- Why normalize timezones before building a timeline?
- What does a timeline gap suggest?
