---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Incident response",
  "title": "Recovery",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 323,
  "prerequisites": [
    "eradication"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "eradication",
    "lessons-learned",
    "retesting"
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

Recovery brings systems back online carefully, watching for any sign the attacker is still there.

## Definition

Restoring systems from clean backups or rebuilds, validating integrity, and monitoring closely during the return to normal operations.

## Why it matters

Restoring too fast, from a backup that was itself compromised, reintroduces the incident.

## Core concepts

- **Clean restore vs rebuild**.
- **Backup integrity verification**.
- **Phased return to production**.
- **Heightened monitoring post-recovery**.
- **Validation testing**.

## How it works

1. Clean source (backup or rebuild) is chosen.
2. System is restored and verified clean.
3. It's returned to production in phases.
4. Monitoring is heightened afterward.

## Worked example

Write a phased recovery plan for a single compromised web server: what you verify before it's back in production.

## Attack scenarios

Restoring from a backup taken after the compromise began reinfects the restored system.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Verify backup timestamps against the known compromise window, phase the return, monitor closely.

## Revision questions

- Why could a backup itself be compromised?
- Why monitor closely right after recovery?
