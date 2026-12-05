---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "Windows users and groups",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 233,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-acl",
    "access-tokens",
    "active-directory",
    "privileged-accounts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "whoami"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Local users and groups",
      "url": "https://learn.microsoft.com/windows/security/identity-protection/access-control/local-accounts",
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

Windows accounts and groups decide who gets which rights. Group membership is a main way privilege is granted.

## Definition

Local and domain users, groups and built-in accounts, each identified by a SID, with groups granting rights and permissions via the token.

## Why it matters

Reviewing group membership (Administrators, Remote Desktop Users, Backup Operators) is a basic privilege audit.

## Core concepts

- **SIDs**: stable identifiers.
- **Built-in groups**: Administrators, Users, Backup Operators.
- **Local vs domain**: where the account lives.
- **Well-known accounts**: Administrator, SYSTEM.
- **Group nesting**: indirect membership.

## How it works

1. Account logs on.
2. Token is built with user and group SIDs.
3. Access checks use those SIDs.
4. Membership changes apply at next logon.

## Worked example

Run `whoami /groups` in your lab and note which groups appear that you did not expect, especially nested ones.

## Attack scenarios

Over-broad groups, shared local admin passwords and stale accounts widen access.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least privilege, unique local admin passwords, regular review of privileged groups, disable unused accounts.

## Revision questions

- Why does group nesting matter?
- What is a SID?
