---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Trust relationships",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 253,
  "prerequisites": [
    "forests"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "forests",
    "trees",
    "active-directory-domains",
    "ad-attack-paths"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "nltest"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Trust relationships",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/plan/forest-design-models",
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

A trust lets one domain accept logins vouched for by another. Handy for business, dangerous if too broad.

## Definition

Trust relationships configure how authentication requests pass between domains or forests (one-way, two-way, transitive, forest, external, shortcut) with controls like SID filtering.

## Why it matters

Trusts can extend a compromise across boundaries; they are a major review item in multi-domain environments.

## Core concepts

- **Direction**: who trusts whom.
- **Transitivity**.
- **SID filtering / quarantine**.
- **Selective authentication**.
- **Trust accounts**.

## How it works

1. Domain A trusts domain B.
2. B's users can authenticate to A resources.
3. Referrals are followed through trust paths.
4. Filtering limits what is honoured.

## Worked example

`nltest /domain_trusts` in a lab lists trusts; note direction and type.

## Attack scenarios

Over-broad trusts, missing SID filtering and shared admin accounts let access cross boundaries.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Minimise trusts, enable SID filtering and selective authentication, review regularly.

## Revision questions

- What is SID filtering?
- Why is transitivity risky?
