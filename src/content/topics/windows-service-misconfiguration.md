---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Windows service misconfiguration",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 271,
  "prerequisites": [
    "windows-services"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-services",
    "unquoted-service-paths",
    "registry-permissions",
    "windows-acl",
    "windows-privileges"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "sc"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Windows local privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: Linux and Windows privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux / Windows Privilege Escalation",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Windows services run in the background, often as SYSTEM. If an ordinary user can change a service's settings, replace its executable, or write where it loads code, the service becomes a ladder to higher privilege.

## Definition

Weak configuration of a service or its resources: modifiable service configuration, writable service binaries or directories, weak registry ACLs on service keys, unquoted paths, and over-privileged service accounts.

## Why it matters

Service misconfigurations are among the most common Windows local privilege-escalation findings, and they are straightforward to audit and fix.

## Core concepts

- **Service configuration rights**: who may change the binary path or start/stop the service.
- **Binary and directory ACLs**: who may write the executable or its folder.
- **Registry ACLs**: service settings live in the registry ([Registry permissions](../topics/registry-permissions/)).
- **Service account**: the identity and rights it runs with.
- **DLL search order**: writable load paths ([DLL search-order issues](../topics/dll-search-order-issues/)).

## How it works

Enumerate services in your lab with account, path and ACLs; check each for modify rights by low-privilege users; compare to what is required. See also [Unquoted service paths](../topics/unquoted-service-paths/).

## Worked example

A lab service's executable sits in a folder where `Users` have Modify. Replacing it would run attacker code as the service account. Fix: remove `Users` write permission and install under a protected path.

## Where to learn (free resources)

Microsoft documentation on service security, TryHackMe and HTB Academy Windows privilege modules, the "explore Windows users and privileges" lab here.

## Attack scenarios

A modifiable service, binary, registry key or load path lets a standard user make a SYSTEM-run service execute their code, a common local privilege escalation finding in internal tests.

## Defences

Least-privilege service accounts (virtual accounts or gMSAs), protected install directories, locked service ACLs, change monitoring, regular audits.

## Revision questions

- Name three service resources whose permissions matter.
- Why prefer virtual or managed service accounts?
