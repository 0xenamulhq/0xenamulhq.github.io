---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Windows artifacts",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 332,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "browser-artifacts",
    "timeline-analysis",
    "persistence"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft: Windows forensic artifacts overview",
      "url": "https://learn.microsoft.com/windows/security/",
      "kind": "official"
    },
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

Windows keeps traces of almost everything in predictable places: the registry, prefetch, event logs and more.

## Definition

OS-specific artifact locations (registry hives, prefetch files, event logs, shellbags, LNK files) that record execution history, file access and user activity.

## Why it matters

Knowing where Windows itself already logs activity means an investigation often doesn't need extra instrumentation to answer 'did X run'.

## Core concepts

- **Registry hives**.
- **Prefetch (execution history)**.
- **Event logs**.
- **Shellbags and LNK files (file/folder access)**.
- **Recent documents/jump lists**.

## How it works

1. User/attacker performs an action.
2. Windows records it in one or more artifact locations.
3. Analyst parses the relevant artifact.
4. Findings are cross-referenced across artifact types.

## Worked example

On a lab Windows VM, check Prefetch for evidence that a specific program was ever run, even if its file was later deleted.

## Attack scenarios

Prefetch keeps execution evidence for programs that have since been deleted, often surviving attempts to 'clean up.'

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Collect and review these artifacts routinely in any Windows IR, not just after a confirmed incident.

## Revision questions

- What does a Prefetch file prove?
- Name three Windows artifact categories beyond logs.
