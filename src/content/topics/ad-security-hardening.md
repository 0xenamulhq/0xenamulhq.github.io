---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory risk",
  "title": "AD security hardening",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 258,
  "prerequisites": [
    "ad-attack-paths"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "privileged-accounts",
    "kerberos",
    "ntlm",
    "ad-attack-paths"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Best practices for securing Active Directory",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory",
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

Hardening is the defensive mirror of everything you learn about AD attacks: close the doors the attack paths use.

## Definition

A set of controls to reduce the attack surface and privilege exposure of Active Directory: tiering, least privilege, credential protection, protocol hardening and monitoring.

## Why it matters

Your reports will end with hardening advice; knowing the standard controls makes recommendations concrete.

## Core concepts

- **Tier model**: separate admin tiers.
- **LAPS and gMSA**: unique, managed secrets.
- **Protocol hardening**: signing, restrict NTLM.
- **Protected Users and Credential Guard**.
- **Monitoring and backups**.

## How it works

1. Inventory privileged accounts and paths.
2. Remove unneeded rights.
3. Harden protocols and credential storage.
4. Monitor and test regularly.

## Worked example

For each attack path in your lab write the cheapest edge to cut: reset an ACL, add the account to Protected Users, deploy LAPS.

## Attack scenarios

Without hardening, one compromised workstation can become full domain compromise.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply the controls above, test with graph analysis, patch DCs, protect backups, and re-test.

## Revision questions

- Name five AD hardening controls.
- How do you verify a path is closed?
