---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "PowerShell",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 236,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-architecture",
    "windows-event-logs",
    "windows-defender"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: PowerShell documentation",
      "url": "https://learn.microsoft.com/powershell/",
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

PowerShell is Windows' scripting shell. Administrators automate with it, and so do attackers because it is already there.

## Definition

PowerShell is a task-automation shell and scripting language built on .NET with deep access to Windows, WMI and Active Directory.

## Why it matters

Understanding it is essential for administration, testing and defence; logging and constrained modes reduce misuse.

## Core concepts

- **Cmdlets and pipelines**: objects, not text.
- **Execution policy**: a guard rail, not a security boundary.
- **Remoting**: run commands on other hosts.
- **Logging**: script block, module and transcription.
- **Constrained language mode**.

## How it works

1. User or script runs a cmdlet.
2. PowerShell calls .NET/Windows APIs.
3. Results flow along the pipeline.
4. Logging may record the script.

## Worked example

In a lab, enable script block logging and run a harmless command; find it in the event log.

## Attack scenarios

Living-off-the-land: built-in tooling used for discovery, movement and persistence, harder to detect than custom malware.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enable script block logging, constrained language mode where possible, application control, restrict remoting, monitor.

## Revision questions

- Is execution policy a security boundary?
- Which logs show PowerShell activity?
