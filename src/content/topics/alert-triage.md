---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Alert triage",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 303,
  "prerequisites": [
    "security-monitoring"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "soc-architecture",
    "false-positives",
    "incident-severity",
    "security-playbooks"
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

Triage is the first, fast judgment call: is this alert worth a closer look right now?

## Definition

The process of reviewing, prioritising and initially classifying alerts (true/false positive, severity) as they arrive.

## Why it matters

With hundreds of alerts a day, triage skill is what separates a useful Tier 1 analyst from a rubber stamp.

## Core concepts

- **Context gathering**.
- **True vs false positive**.
- **Initial severity**.
- **Escalation decision**.
- **Documentation**.

## How it works

1. Alert fires.
2. Analyst gathers quick context.
3. Classifies true/false positive and severity.
4. Escalates or closes with notes.

## Worked example

Given a sample alert (e.g. 'PowerShell encoded command executed'), write the three pieces of context you'd check before deciding.

## Attack scenarios

Under-triaging a true positive as noise is how real incidents get missed.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Playbooks per alert type, enrichment at alert time, peer review of closed alerts.

## Revision questions

- What context do you check first on triage?
- Why review closed alerts?
