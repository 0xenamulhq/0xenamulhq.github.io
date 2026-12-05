---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Active Directory domains",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 244,
  "prerequisites": [
    "active-directory"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "forests",
    "trees",
    "domain-controllers"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: AD DS domains",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/plan/active-directory-domain-services-design-guide",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Active Directory and Windows rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A domain is a boundary inside AD: one set of users and computers managed together with shared policy and a shared directory partition.

## Definition

An AD domain is an administrative and replication boundary containing objects and a common security policy, served by one or more domain controllers.

## Why it matters

Domain boundaries define where policy and trust apply; the domain is the unit attackers aim to take over.

## Core concepts

- **Domain naming**: DNS names.
- **Domain partition**: replicated among DCs.
- **Domain admins**: control within the domain.
- **Trusts**: links to other domains.
- **Functional levels**: feature and security baselines.

## How it works

1. Domain is created with its first DC.
2. Additional DCs replicate the data.
3. Objects are added and managed.
4. Trusts extend access outside.

## Worked example

Use a lab to run `nltest /dclist:<domain>` and note the DCs; compare with the domain name in DNS.

## Attack scenarios

Domain Admin in a domain is full control of that domain; trusts may extend reach.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Limit domain admins, segment tiers, monitor privileged groups, minimise trusts.

## Revision questions

- Is a domain a security boundary?
- What does a DC replicate?
