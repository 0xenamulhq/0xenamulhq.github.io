---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Writable directories",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 262,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "file-permissions",
    "ownership-and-permissions",
    "cron-job-misconfiguration",
    "path-hijacking"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "find",
    "ls",
    "stat"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: Linux and Windows privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Write access to the right directory can be as powerful as write access to a file. If you can add files to a place root reads or runs from, you can influence what root does.

## Definition

Directories or files writable by lower-privileged users that sit in a privileged execution or configuration path: script directories, `PATH` entries, library paths, service unit directories, web roots that run as another user.

## Why it matters

Misplaced write permissions underlie many Linux privilege issues, including cron, PATH, library loading and service abuse, and are easy to audit.

## Core concepts

- **World-writable and group-writable**: find with `find / -writable -type d 2>/dev/null` in a lab.
- **Sticky bit**: protects files in shared directories like `/tmp` from deletion by others.
- **Ownership**: who really controls the directory.
- **Trust relationships**: which privileged process reads from or runs things in it.

## How it works

List writable directories, filter out the intended ones (`/tmp`, user homes), then for each remaining one ask what privileged process uses it.

## Worked example

A service's configuration directory is group-writable by `users`. A low-privilege account could change the service's behaviour. Fix: root-owned, mode 755/644, writable only by the service owner.

## Where to learn (free resources)

Linux permissions topics in this workspace, the SUID audit lab, HackTricks.

## Attack scenarios

Write access in a privileged path lets a low-privilege account alter what higher-privilege processes load, run or read, which is the common root cause behind several escalation classes.

## Defences

Least-privilege permissions, root ownership of anything privileged processes read or execute, `nosuid`/`noexec` where suitable, file-integrity monitoring.

## Revision questions

- Why does the sticky bit exist?
- Why is a writable config directory risky?
