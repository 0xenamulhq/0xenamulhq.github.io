---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "DLL search-order issues",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 276,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-service-misconfiguration",
    "windows-acl",
    "unquoted-service-paths",
    "path-hijacking"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: DLL hijacking",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Microsoft: Dynamic-link library security",
      "url": "https://learn.microsoft.com/windows/win32/dlls/dynamic-link-library-security",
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

When a Windows program needs a library (DLL) it searches several folders in order. If a writable folder comes first, a planted look-alike library loads instead.

## Definition

DLL search-order hijacking: a privileged process loads a DLL from a location influenced by a lower-privileged user because the library is requested without a full path or the search path includes writable directories.

## Why it matters

It is a classic privilege-escalation and persistence route and a common application-security review item for installers and services.

## Core concepts

- **Search order**: application directory, system directories, current directory and `PATH` entries, depending on settings.
- **Safe DLL search mode**: reduces risk from the current directory.
- **Fully-qualified loading**: absolute paths or restricted search flags.
- **Missing DLLs**: libraries requested but not present.
- **Signed code requirements**: block unsigned loads.

## How it works

1. Identify privileged processes and the DLLs they load.
2. Note libraries loaded from unprotected locations or missing.
3. Check write access to those locations.
4. Fix by absolute paths and protected directories.

## Worked example

In a lab, an application installed in a user-writable folder loads a helper library by bare name. Fix: install under a protected directory and load with a full path.

## Attack scenarios

Placing a malicious library where a privileged process will find it first gives code execution at that privilege and persistence.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Fully-qualified DLL loads, `LoadLibraryEx` with safe flags, protected install directories, code signing, application allowlisting.

## Revision questions

- Why does a bare DLL name matter?
- What does safe DLL search mode change?
