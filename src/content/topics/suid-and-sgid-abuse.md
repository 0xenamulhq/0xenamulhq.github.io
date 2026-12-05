---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "SUID and SGID abuse",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 259,
  "prerequisites": [
    "suid-sgid-and-sticky-bit"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "suid-sgid-and-sticky-bit",
    "linux-privilege-escalation-concepts",
    "sudo-misconfiguration",
    "file-permissions"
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
    },
    {
      "title": "man7: execve and set-user-ID",
      "url": "https://man7.org/linux/man-pages/man2/execve.2.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A normal program runs with *your* rights. A SUID program runs with its *owner's* rights, which for root-owned files means root. Some programs have to be like that (changing your password). If a SUID program can be steered into doing something else, it becomes a path to root.

## Definition

The SUID/SGID permission bits make an executable run with the file owner's or group's effective ID. Abuse refers to using a SUID/SGID binary's legitimate or accidental features to act with the owner's privileges, usually because it is non-standard, outdated or can run other programs.

## Why it matters

Listing SUID binaries is a standard step in Linux privilege review. Unusual entries are leads; standard ones are expected. It is also a hardening checklist item.

## Core concepts

- **Real vs effective UID**: who you are versus whose rights the process uses.
- **Find SUID files**: `find / -perm -4000 -type f 2>/dev/null` on your own lab.
- **Standard vs non-standard**: compare against the distribution's known list.
- **Capability of the binary**: can it read/write files, run commands, or load libraries I control?
- **Writable dependencies**: a SUID program that executes or loads something writable is risky.

## How it works

Enumerate SUID/SGID files, discard the expected ones, then for each unusual binary ask what it can do and what it trusts (paths, config files, libraries). See [SUID, SGID and sticky bit](../topics/suid-sgid-and-sticky-bit/).

## Worked example

On a lab VM you add a copy of a text tool with the SUID bit set to simulate a careless admin. Listing SUID files shows it among the usual passwd/mount entries; the odd one stands out. The fix is `chmod u-s` and removing the binary.

## Where to learn (free resources)

"Audit SUID files on your own VM" lab here, GTFOBins, HackTricks Linux privilege-escalation pages.

## Attack scenarios

A stray or outdated SUID binary gives a low-privilege user a route to root. Combined with an initial web foothold it completes a chain from remote bug to full host control.

## Defences

Minimise SUID binaries, mount user-writable filesystems `nosuid`, keep packages patched, monitor for new SUID files with file-integrity tools, and review after installs.

## Revision questions

- What does the SUID bit change about a process?
- Why mount `/tmp` with `nosuid`?
