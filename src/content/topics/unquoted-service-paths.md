---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Unquoted service paths",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 272,
  "prerequisites": [
    "windows-services"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-service-misconfiguration",
    "windows-services",
    "windows-privileges",
    "windows-acl"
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
      "title": "Microsoft: CreateProcess lpApplicationName and paths",
      "url": "https://learn.microsoft.com/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessa",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

If a Windows service's path contains spaces and is not wrapped in quotes, Windows may try a shorter path first. `C:\Program Files\My App\svc.exe` could be tried as `C:\Program.exe` before the real file. If a normal user can create a file at one of those earlier spots, the service (often SYSTEM) runs it.

## Definition

An unquoted service path is a service binary path with spaces and no quotes, combined with write access to a directory earlier in the path, so a different executable is launched with the service's privileges.

## Why it matters

It is a well-known Windows misconfiguration found during privilege review, and fixing it is simple. It illustrates how path parsing becomes a security boundary.

## Core concepts

- **Service path (`ImagePath`)**: stored in the service configuration.
- **Parsing rule**: tries each space-delimited prefix with `.exe` appended.
- **Two conditions**: unquoted-with-spaces *and* a writable earlier directory.
- **Service account**: usually LocalSystem, hence the impact.

## How it works

List services and their paths in your lab, flag those with spaces and no quotes, then check ACLs on the intermediate directories ([Windows ACL](../topics/windows-acl/)). Only the combination is exploitable.

## Worked example

A lab service points to `C:\Program Files\Lab Tools\agent.exe` without quotes. `C:\` is not writable by standard users, so it is not exploitable, but still worth fixing. Quote the path to remove the class entirely.

## Where to learn (free resources)

HackTricks Windows privilege-escalation pages, TryHackMe Windows privilege-escalation rooms, `sc qc <service>` in your lab.

## Attack scenarios

With a writable earlier directory, a local user can place an executable that the service launches as SYSTEM, turning a standard account into full control of the host.

## Defences

Quote service paths, install under protected directories, tighten ACLs, audit new services, use least-privilege service accounts.

## Revision questions

- What two conditions make an unquoted path exploitable?
- What is the simplest fix?
