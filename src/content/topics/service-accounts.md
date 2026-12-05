---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory risk",
  "title": "Service accounts",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 254,
  "prerequisites": [
    "active-directory"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kerberos",
    "privileged-accounts",
    "windows-services",
    "ad-attack-paths"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Group managed service accounts",
      "url": "https://learn.microsoft.com/windows-server/security/group-managed-service-accounts/group-managed-service-accounts-overview",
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

Service accounts run applications and services. They are often forgotten, over-privileged and have old passwords.

## Definition

Accounts (user-based, managed or group-managed) under which services run, frequently with SPNs and broad rights.

## Why it matters

They are prime targets: weak passwords can be guessed offline ([Kerberos](../topics/kerberos/)), and their privileges are often excessive.

## Core concepts

- **SPNs**: bind accounts to services.
- **gMSA**: managed, auto-rotated passwords.
- **Least privilege**.
- **Password age**.
- **Interactive logon denial**.

## How it works

1. Service needs an identity.
2. Account is created with an SPN.
3. Service runs and authenticates as it.
4. Passwords rotate (gMSA) or are managed manually.

## Worked example

List accounts with SPNs in your lab domain and check each password's age and group membership.

## Attack scenarios

Offline guessing of service tickets, reuse of service credentials, and local admin rights spread.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use gMSAs, long random passwords, least privilege, deny interactive logon, rotate and monitor.

## Revision questions

- What advantage does a gMSA offer?
- Why do SPNs matter?
