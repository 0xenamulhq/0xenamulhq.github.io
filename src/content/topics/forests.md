---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Forests",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 245,
  "prerequisites": [
    "active-directory-domains"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "active-directory",
    "trees",
    "trust-relationships",
    "active-directory-domains"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: AD forests",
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

A forest is the top-level container of AD: one or more domains sharing a schema and configuration.

## Definition

An Active Directory forest is a collection of domain trees that share a common schema, global catalog and configuration, and is the true security boundary of AD.

## Why it matters

Microsoft treats the forest, not the domain, as the security boundary: compromise of one domain can often reach others in the same forest.

## Core concepts

- **Schema**: shared object definitions.
- **Global catalog**: searchable partial copy.
- **Enterprise Admins**: forest-wide rights.
- **Forest trusts**.
- **Root domain**.

## How it works

1. Forest root domain is created.
2. Child and tree domains are added.
3. Schema and configuration replicate forest-wide.
4. Trusts connect forests.

## Worked example

Sketch your lab forest: root domain, one child domain, and where Enterprise Admins live.

## Attack scenarios

Child-to-parent privilege paths within a forest are a known risk; separate forests for stronger isolation.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Treat the forest as the boundary, limit Enterprise Admins, use separate forests for high-risk zones.

## Revision questions

- Domain or forest: which is the security boundary?
- What is shared across a forest?
