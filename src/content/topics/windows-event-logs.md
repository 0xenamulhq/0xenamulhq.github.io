---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "Windows event logs",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 235,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-architecture",
    "windows-credential-exposure",
    "ad-attack-paths"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Windows security auditing",
      "url": "https://learn.microsoft.com/windows/security/threat-protection/auditing/security-auditing-overview",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Windows writes a diary of what happens: logons, process starts, permission changes. That diary is how defenders spot attacks and how you prove what happened.

## Definition

Windows Event Logs record system, application and security events, including authentication (4624/4625), privileged use, process creation and account changes, when auditing is enabled.

## Why it matters

Detection and incident response depend on them, and testers who understand them can predict what a client will see.

## Core concepts

- **Channels**: Security, System, Application, Sysmon.
- **Event IDs**: logons, failures, group changes.
- **Audit policy**: what gets logged.
- **Forwarding**: central collection.
- **Retention**: how long evidence lasts.

## How it works

1. An action occurs.
2. Audit policy decides if it is logged.
3. Event is written to the channel.
4. Collectors forward for analysis.

## Worked example

Use the 'read Windows event logs' lab here: filter Security for failed logons and note account, source and logon type.

## Attack scenarios

Attackers try to clear or avoid logs; defenders look for log clearing and suspicious patterns.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enable meaningful audit policies, forward logs centrally, protect log integrity, alert on clearing.

## Revision questions

- Which event shows a successful logon?
- Why forward logs off-host?
