---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "Windows services",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 234,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-service-misconfiguration",
    "unquoted-service-paths",
    "windows-privileges",
    "scheduled-tasks"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "sc"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Services overview",
      "url": "https://learn.microsoft.com/windows/win32/services/services",
      "kind": "official"
    },
    {
      "title": "HackTricks: Windows / AD methodology",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Services are Windows programs that run in the background, often as SYSTEM, from boot onward.

## Definition

Windows services are long-running processes managed by the Service Control Manager, each with a binary path, start type, account and security descriptor.

## Why it matters

Their privilege and persistence make misconfiguration a top escalation vector.

## Core concepts

- **Service Control Manager**: starts and manages services.
- **Start types**: automatic, manual, disabled.
- **Service account**: LocalSystem, NetworkService, virtual or custom.
- **Binary path**: what is executed.
- **Service ACL**: who can control it.

## How it works

1. System boots; SCM starts services.
2. Each runs under its configured account.
3. Management actions are checked against the service ACL.
4. Failures can trigger recovery actions.

## Worked example

`sc query` and `sc qc <name>` in a lab show state and configuration; note account and binary path.

## Attack scenarios

Modifiable services, writable binaries and weak accounts allow escalation and persistence.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege accounts, protected binaries, tight service ACLs, audit changes.

## Revision questions

- What are three service security properties?
- Why prefer virtual accounts?
