---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Windows credential exposure",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 277,
  "prerequisites": [
    "windows-authentication"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-authentication",
    "ntlm",
    "kerberos",
    "lsass",
    "lateral-movement-concepts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK: Credential Access (TA0006)",
      "url": "https://attack.mitre.org/tactics/TA0006/",
      "kind": "standard"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: related modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Windows keeps proof of your identity in several places so you do not retype your password. Each place is somewhere secrets can leak from.

## Definition

The ways credential material (passwords, hashes, tickets, tokens, stored secrets) is stored or exposed on Windows systems: process memory, local databases, cached domain logons, files, scripts and configuration.

## Why it matters

Credential exposure fuels lateral movement and privilege escalation. Testers report where secrets sit; defenders remove or protect them.

## Core concepts

- **Memory**: logon sessions keep reusable material.
- **Local and domain databases**: protected stores of hashes.
- **Cached logons**: allow offline sign-in.
- **Files and scripts**: passwords in configs, scripts and shares.
- **Protections**: Credential Guard, LSA protection, LAPS.

## How it works

1. Inventory where credentials appear on a host in your lab.
2. Check file shares and scripts for embedded secrets.
3. Review what protections are enabled.
4. Reduce exposure and rotate.

## Worked example

In a lab file share you find a deployment script containing a service-account password. The finding: hard-coded credential. The fix: remove it, use a secrets store or gMSA, rotate the password.

## Attack scenarios

Secrets in shares and scripts enable domain access; admin logons to workstations leave reusable material; shared local admin passwords spread compromise.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

LAPS, Credential Guard, restricted admin logon, secrets management, scanning shares and repositories for credentials, tiered administration.

## Revision questions

- Where do credentials commonly leak on Windows?
- What does LAPS solve?
