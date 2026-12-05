---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Trees",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 246,
  "prerequisites": [
    "active-directory-domains"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "forests",
    "active-directory-domains",
    "trust-relationships"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: AD design guide",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/plan/active-directory-domain-services-design-guide",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A tree is a group of domains sharing one contiguous DNS name, like `corp.example.com` and `eu.corp.example.com`.

## Definition

A domain tree is a hierarchy of domains within a forest that share a namespace and automatic two-way transitive trusts.

## Why it matters

Knowing tree structure explains which trusts exist by default and how far access can extend.

## Core concepts

- **Parent and child domains**.
- **Contiguous namespace**.
- **Transitive trusts**.
- **Multiple trees in a forest**.
- **Naming**.

## How it works

1. Child domain joins under parent.
2. Trust is created automatically.
3. Authentication flows via the trust path.
4. Policies stay per domain.

## Worked example

Map the domain names in your lab and mark which share a namespace.

## Attack scenarios

Default transitive trusts can extend a compromise from child to parent.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Review trust paths, apply SID filtering, limit cross-domain admin rights.

## Revision questions

- What trust exists by default between parent and child?
- What defines a tree?
