---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "MITRE ATT&CK",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 313,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "threat-hunting",
    "detection-engineering",
    "sigma-rules"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK",
      "url": "https://attack.mitre.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

ATT&CK is a shared map of how real attackers actually operate, organized into tactics and techniques.

## Definition

A knowledge base of adversary tactics, techniques and procedures (TTPs) observed in the wild, organized by tactic (e.g. initial access, persistence) and used to map detections and gaps.

## Why it matters

It's the common language between red team, blue team and reports — citing a technique ID makes a finding precise and searchable.

## Core concepts

- **Tactics vs techniques vs procedures**.
- **Technique IDs (e.g. T1059)**.
- **Sub-techniques**.
- **Navigator heatmaps**.
- **Mapping detections to coverage**.

## How it works

1. Observed behaviour is tagged.
2. Tactic and technique are identified.
3. Detections/mitigations are mapped to it.
4. Coverage gaps are visualised.

## Worked example

Pick three techniques from a tactic you care about (e.g. Credential Access) and write one way to detect each.

## Attack scenarios

A report that says 'the attacker used T1003 (OS Credential Dumping)' is immediately actionable for a blue team; vague prose isn't.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Map detection coverage to ATT&CK, prioritise gaps by likely use against you.

## Revision questions

- What's a tactic vs a technique?
- Why map detections to ATT&CK?
