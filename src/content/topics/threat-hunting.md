---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "Threat hunting",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 309,
  "prerequisites": [
    "mitre-attandck",
    "siem"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "edr-and-xdr",
    "mitre-attandck",
    "detection-engineering"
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
    },
    {
      "title": "TryHackMe SOC Level 1 path",
      "url": "https://tryhackme.com/path/outline/soclevel1",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Threat hunting is proactively looking for attackers who got past existing alerts, instead of waiting for one to fire.

## Definition

Hypothesis-driven searches through telemetry (often mapped to ATT&CK techniques) for signs of compromise not yet caught by rules.

## Why it matters

It assumes breach and tests detection coverage directly — a more advanced SOC skill than alert triage.

## Core concepts

- **Hypothesis formation**.
- **Mapping to ATT&CK techniques**.
- **Telemetry queries**.
- **Confirm or refute**.
- **New detections from findings**.

## How it works

1. Start from a plausible technique (e.g. T1059 command and scripting).
2. Search telemetry for its signature.
3. Confirm or refute the hypothesis.
4. Write a new detection if confirmed.

## Worked example

Pick one MITRE ATT&CK technique and write the hypothesis and the exact log query you'd run to hunt for it in your own lab's logs.

## Attack scenarios

Living-off-the-land techniques (using built-in admin tools) evade signature detection and are exactly what hunting is for.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Regular scheduled hunts, convert findings into permanent detections, track coverage by technique.

## Revision questions

- What makes hunting different from alert triage?
- Give an example hypothesis.
