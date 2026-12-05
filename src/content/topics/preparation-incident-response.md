---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Incident response",
  "title": "Preparation (incident response)",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 318,
  "prerequisites": [
    "incident-response-overview"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "incident-response-overview",
    "security-playbooks"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-61",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Preparation is everything done before an incident happens so the response isn't improvised.

## Definition

Building the IR plan, playbooks, tooling, contact lists, backups and training that make the rest of the lifecycle possible.

## Why it matters

An incident is the worst time to discover you have no backups, no contact list and no plan.

## Core concepts

- **IR plan and playbooks**.
- **Tooling readiness (EDR, forensic kit)**.
- **Contact lists and authority**.
- **Tested backups**.
- **Training/tabletops**.

## How it works

1. Plan and playbooks are written.
2. Tools are deployed and tested.
3. Contacts and authority are documented.
4. Tabletop exercises validate readiness.

## Worked example

Write a one-page IR 'go bag' checklist for your own portfolio project: who to contact, what logs to pull first, where backups are.

## Attack scenarios

Untested backups often fail exactly when needed, during a ransomware incident.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Regularly test backups and restores, run tabletop exercises, keep contact lists current.

## Revision questions

- Why test backups before an incident, not during?
- What belongs in an IR contact list?
