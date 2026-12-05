---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Active Directory",
  "title": "Organizational Units",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 248,
  "prerequisites": [
    "active-directory-domains"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "group-policy",
    "active-directory",
    "privileged-accounts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Organizational units",
      "url": "https://learn.microsoft.com/windows-server/identity/ad-ds/plan/reviewing-ou-design-concepts",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

OUs are folders inside a domain. They organise objects and let you delegate control and apply policy to groups of them.

## Definition

An organizational unit is a container within a domain used to group objects for administration, GPO application and delegated permissions.

## Why it matters

OU design defines who can administer what; delegation mistakes on OUs create indirect admin paths.

## Core concepts

- **Containers vs groups**: OUs organise; groups grant.
- **Delegation of control**.
- **GPO links**.
- **Nesting**.
- **Protection from accidental deletion**.

## How it works

1. Admin creates OUs by function or tier.
2. Objects are placed in OUs.
3. Policies and delegation are applied.
4. Reviews check OU permissions.

## Worked example

In a lab, check who has `GenericAll` or reset-password rights on an OU containing admin accounts.

## Attack scenarios

Delegated rights on an OU can equal control of the accounts inside.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Delegate minimum rights, separate admin OUs, audit ACLs, tier OU structure.

## Revision questions

- OU vs group?
- Why audit OU delegation?
