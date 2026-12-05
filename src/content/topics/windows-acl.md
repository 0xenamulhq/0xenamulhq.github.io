---
{
  "domain": "b8-windows-security-and-active-directory",
  "subject": "Windows internals",
  "title": "Windows ACL",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 232,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ntfs",
    "registry-permissions",
    "windows-service-misconfiguration",
    "access-tokens"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Access control lists",
      "url": "https://learn.microsoft.com/windows/win32/secauthz/access-control-lists",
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

An ACL is the list attached to a file, key or other object saying who may do what. Windows compares your token to that list on every access.

## Definition

A security descriptor's discretionary ACL (DACL) is a list of access control entries (ACEs) granting or denying rights to SIDs; the system access check evaluates them against the caller's token.

## Why it matters

Most Windows privilege problems are ACL mistakes: a writable service binary, a modifiable key, a folder anyone can write to.

## Core concepts

- **ACE**: allow/deny, SID, rights.
- **DACL and SACL**: permissions vs auditing.
- **Inheritance**: propagation from parents.
- **Owner**: can change the ACL.
- **Effective access**: result of all entries.

## How it works

1. Identify the object and its descriptor.
2. Collect token SIDs.
3. Evaluate ACEs in order.
4. Return granted rights.

## Worked example

With `icacls` on a lab service folder, find any entry giving `Users` Modify or Write: that is a finding.

## Attack scenarios

Weak ACLs on binaries, services or keys let standard users change privileged behaviour.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege ACLs, regular audits, remove broad groups from sensitive objects, monitor ACL changes.

## Revision questions

- DACL vs SACL?
- Why does the owner matter?
