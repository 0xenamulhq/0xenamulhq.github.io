---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows security features",
  "title": "Windows Firewall",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 241,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-defender",
    "windows-architecture",
    "network-segmentation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Windows Defender Firewall",
      "url": "https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/",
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

The Windows firewall decides which network connections are allowed in and out of a machine.

## Definition

A host-based stateful firewall with profile-specific rules (Domain, Private, Public) for inbound and outbound traffic.

## Why it matters

Host firewalls limit lateral movement and exposure when network segmentation is weak.

## Core concepts

- **Profiles**: Domain, Private, Public.
- **Inbound vs outbound rules**.
- **Rule scope**: ports, programs, addresses.
- **Group Policy management**.
- **Logging**.

## How it works

1. Packet arrives or is sent.
2. Rules are evaluated for the active profile.
3. Allowed or blocked.
4. Logs record drops if enabled.

## Worked example

In a lab, list inbound allow rules; a broad rule allowing any remote address to SMB or RDP is a finding.

## Attack scenarios

Permissive rules enable lateral movement to file sharing and remote management services.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Default-deny inbound, restrict by scope, centrally manage via policy, log drops.

## Revision questions

- What are the three profiles?
- How does the host firewall help against lateral movement?
