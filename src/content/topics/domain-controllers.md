---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Domain Controllers",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 247,
  "prerequisites": [
    "active-directory-domains"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "ldap",
    "kerberos",
    "ad-security-hardening"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nltest"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Domain controllers",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Active Directory and Windows rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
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

Domain controllers are the servers that hold the directory and approve every domain logon. They are the crown jewels.

## Definition

A domain controller (DC) hosts a writable or read-only copy of the AD database (NTDS.dit), runs the KDC and LDAP, and replicates with other DCs.

## Why it matters

Compromise of a DC means compromise of every account and secret in the domain, so DC protection is the first rule of AD security.

## Core concepts

- **NTDS.dit**: the directory database.
- **KDC**: Kerberos ticket service.
- **Replication**: copies between DCs.
- **RODC**: read-only domain controller.
- **DNS and SYSVOL on DCs**.

## How it works

1. Client contacts a DC for authentication.
2. DC validates and issues tickets.
3. Changes replicate to other DCs.
4. DC logs the events.

## Worked example

`nltest /dclist:` in a lab lists DCs. Check which services listen on one; it should expose only required ones.

## Attack scenarios

Anyone able to log on to a DC or read its backups can reach every secret, so access paths to DCs are the target.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Strict admin access, no browsing or email on DCs, patching, backup protection, monitoring, tiering.

## Revision questions

- What does NTDS.dit contain?
- Why must backups of a DC be protected?
