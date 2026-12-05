---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory risk",
  "title": "Delegation",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 255,
  "prerequisites": [
    "kerberos"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kerberos",
    "service-accounts",
    "privileged-accounts",
    "ad-attack-paths"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Kerberos constrained delegation overview",
      "url": "https://learn.microsoft.com/windows-server/security/kerberos/kerberos-constrained-delegation-overview",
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

Delegation lets a service act on a user's behalf towards another service, like a web app querying a database as the user.

## Definition

Kerberos delegation (unconstrained, constrained, resource-based constrained) allows a service to obtain tickets for other services using a user's identity.

## Why it matters

Delegation concentrates trust; misconfigured delegation is a recurring AD privilege-escalation path.

## Core concepts

- **Unconstrained**: service stores user TGTs.
- **Constrained**: limited to named services.
- **Resource-based**: target decides who may delegate.
- **Protocol transition**.
- **Sensitive account protection**.

## How it works

1. User authenticates to service.
2. Service requests tickets on the user's behalf.
3. KDC checks delegation settings.
4. Target service accepts the delegated ticket.

## Worked example

Find computers and accounts with delegation enabled in your lab and ask whether each really needs it.

## Attack scenarios

A compromised delegation-enabled host can obtain tickets for users or services beyond its need.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Avoid unconstrained delegation, use constrained/RBCD sparingly, mark admin accounts 'sensitive and cannot be delegated', monitor.

## Revision questions

- Why is unconstrained delegation dangerous?
- What does 'sensitive and cannot be delegated' do?
