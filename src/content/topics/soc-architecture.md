---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "SOC architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 298,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "security-monitoring",
    "siem",
    "log-collection",
    "incident-response-overview"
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

A Security Operations Center is the team and tooling that watches for and responds to attacks around the clock.

## Definition

The people (analysts, tiers), process (playbooks, escalation) and technology (SIEM, EDR, log sources) that together detect and respond to security events.

## Why it matters

Understanding SOC structure tells you where you'd sit as an analyst and what a pentest report needs to be actionable for one.

## Core concepts

- **Tier 1/2/3 analysts**.
- **SIEM as the hub**.
- **Playbooks and escalation paths**.
- **Log sources feeding in**.
- **Metrics (MTTD/MTTR)**.

## How it works

1. Log sources send events to the SIEM.
2. Tier 1 triages alerts.
3. Tier 2 investigates, escalates if needed.
4. Tier 3/IR handles confirmed incidents.

## Worked example

Diagram your own mini SOC: pick 3 log sources, a SIEM, and write one escalation rule from Tier 1 to Tier 2.

## Attack scenarios

Poor escalation paths mean real incidents sit in a queue; attackers rely on alert fatigue.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Clear playbooks, tiered escalation, tuned alerting to reduce fatigue.

## Revision questions

- What do Tier 1 vs Tier 3 analysts do?
- Why track MTTD/MTTR?
