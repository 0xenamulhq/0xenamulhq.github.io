---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Registry permissions",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 274,
  "prerequisites": [
    "windows-registry"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-registry",
    "windows-service-misconfiguration",
    "windows-acl",
    "scheduled-tasks"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Windows registry and privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Microsoft: Registry key security",
      "url": "https://learn.microsoft.com/windows/win32/sysinfo/registry-key-security-and-access-rights",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The registry stores settings for Windows and its services. If a normal user can edit a key that a privileged service reads, they can change how it behaves.

## Definition

Weak ACLs on registry keys that control privileged components, such as service configuration, autoruns and application settings.

## Why it matters

Service paths, autoruns and component registration live in the registry, so weak ACLs there are a direct escalation or persistence route.

## Core concepts

- **Hives and keys**: `HKLM` vs `HKCU`.
- **ACLs on keys**: who can write.
- **Service keys**: `ImagePath` and related values.
- **Autorun locations**: run at logon or boot.
- **Inheritance**: permissions flow to subkeys.

## How it works

1. Enumerate sensitive keys in your lab.
2. Review ACLs for write rights by non-admins.
3. Identify which privileged component reads each key.
4. Fix permissions and verify.

## Worked example

A lab service key allows `Users` to modify `ImagePath`. A standard user could point the service to another executable. Fix the key's ACL and re-check the service configuration.

## Attack scenarios

Service reconfiguration, persistence through autorun keys, tampering with security-relevant settings.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Default-secure ACLs, audit permission changes, least privilege, monitor critical key modifications.

## Revision questions

- Why is a writable service key serious?
- Which hive is machine-wide?
