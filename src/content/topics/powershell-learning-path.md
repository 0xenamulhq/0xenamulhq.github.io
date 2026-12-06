---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: useful",
  "title": "PowerShell learning path",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 120,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-architecture",
    "windows-registry"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: PowerShell documentation",
      "url": "https://learn.microsoft.com/en-us/powershell/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

PowerShell is to Windows what Bash is to Linux, and it's also the single most common living-off-the-land tool in Windows-based attacks and defences alike.

## Definition

A learning path for PowerShell as both an admin/automation tool and a security-relevant one: cmdlet syntax, the object pipeline (distinct from Bash's text pipeline), and why PowerShell logging is a major blue-team data source.

## Why it matters

Most Windows post-exploitation tooling and a large share of real-world Windows malware execution happens through PowerShell, so reading it fluently matters for both offense and defence.

## Core concepts

- **Cmdlet syntax**: Verb-Noun naming (`Get-Process`, `Set-Item`) is consistent and learnable as a pattern.
- **The object pipeline**: PowerShell pipes .NET objects between cmdlets, not plain text — a key difference from Bash.
- **Execution policy**: a speed bump, not a security boundary — important to understand what it actually does and doesn't prevent.
- **Script block logging**: a major defensive telemetry source, and why obfuscated PowerShell is a common detection target.
- **Remoting** (`Invoke-Command`, WinRM): how PowerShell is used for both legitimate admin and lateral movement.

## How it works

1. Learn cmdlet syntax by running `Get-Help` and `Get-Command` interactively on a Windows VM.
2. Practise the object pipeline: pipe `Get-Process` into `Where-Object` and `Sort-Object` to filter and sort live data.
3. Read what PowerShell's execution policy actually restricts (and doesn't — it's not a security boundary).
4. Study why script block logging exists and what it captures, from a blue-team perspective.
5. Read a disclosed incident report describing living-off-the-land PowerShell use, noting which cmdlets were involved.

## Worked example

On a Windows lab VM, run `Get-Process | Where-Object {$_.CPU -gt 10} | Sort-Object CPU -Descending` and observe how each stage passes structured objects, not plain text, to the next.

## Attack scenarios

An attacker running a heavily obfuscated one-line PowerShell command specifically to evade detection is relying on the fact that execution policy is not a security boundary — which is exactly why script block logging exists as a separate control.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why is PowerShell's object pipeline different from Bash's text pipeline?
- Why is execution policy described as 'not a security boundary'?
- Why does script block logging matter so much for detecting malicious PowerShell use?
