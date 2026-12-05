---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows security features",
  "title": "Windows Defender",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 240,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "lsass",
    "powershell",
    "windows-firewall",
    "windows-event-logs"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Microsoft Defender Antivirus",
      "url": "https://learn.microsoft.com/microsoft-365/security/defender-endpoint/microsoft-defender-antivirus-windows",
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

Windows Defender is the built-in antivirus and endpoint protection. It is on by default and shapes what testers and attackers can do.

## Definition

Microsoft Defender combines signature and behaviour-based detection, cloud protection, attack surface reduction rules and tamper protection.

## Why it matters

Understanding what it detects and where it can be misconfigured helps testers scope realistically and defenders harden.

## Core concepts

- **Real-time protection**.
- **Cloud-delivered detection**.
- **Attack surface reduction rules**.
- **Exclusions**: gaps if too broad.
- **Tamper protection**.

## How it works

1. Files and behaviours are scanned.
2. Detections are blocked or alerted.
3. Telemetry goes to cloud/EDR.
4. Policy governs exclusions.

## Worked example

Review exclusions in a lab; broad folder exclusions are a typical finding because they create blind spots.

## Attack scenarios

Attackers look for exclusions and tamper options; defenders look for tampering attempts.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enable tamper protection, minimise exclusions, deploy ASR rules, monitor alerts.

## Revision questions

- Why are exclusions risky?
- What is ASR?
