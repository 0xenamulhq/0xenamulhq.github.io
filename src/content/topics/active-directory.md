---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Active Directory",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 243,
  "prerequisites": [
    "windows-users-and-groups",
    "dns"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory-domains",
    "domain-controllers",
    "ldap",
    "kerberos",
    "ad-attack-paths"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Active Directory Domain Services overview",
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

Active Directory is the company phone book and bouncer in one: a central database of users, computers and groups, and the system that decides who can log in to what.

## Definition

Active Directory Domain Services (AD DS) is Microsoft's directory service storing identity objects and providing authentication (Kerberos/NTLM), authorisation and policy for Windows networks.

## Why it matters

Most enterprise networks run on it, so internal pentests and defence revolve around it. Compromising AD usually means compromising everything.

## Core concepts

- **Objects**: users, computers, groups, OUs.
- **Domain, tree, forest**: the hierarchy.
- **Domain controllers**: servers holding the directory.
- **LDAP and Kerberos**: query and authentication protocols.
- **Group Policy and trusts**.

## How it works

1. Clients authenticate to a domain controller.
2. The DC returns tickets.
3. Resources check group membership.
4. Policy applies via GPOs.

## Worked example

In a two-VM lab, create a domain, add a user and a group, and join a client. Observe the objects in a directory viewer and the logon events.

## Attack scenarios

Misconfigured permissions, weak service accounts, legacy protocols and excess privileges create attack paths ([AD attack paths](../topics/ad-attack-paths/)).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Tiered administration, least privilege, patching DCs, LAPS, auditing, secure DNS and certificate services ([AD security hardening](../topics/ad-security-hardening/)).

## Revision questions

- What does a domain controller do?
- Why is AD such a valuable target?
