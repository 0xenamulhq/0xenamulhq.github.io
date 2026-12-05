---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Linux capabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 261,
  "prerequisites": [
    "ownership-and-permissions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-privilege-escalation-concepts",
    "suid-and-sgid-abuse",
    "privilege-escalation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "getcap"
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
      "title": "man7: capabilities(7)",
      "url": "https://man7.org/linux/man-pages/man7/capabilities.7.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Instead of "root or nothing", Linux splits root's powers into small pieces called capabilities (bind low ports, read any file, change file ownership). A program given a piece of root's power can sometimes be used to get more.

## Definition

Capabilities are distinct units of privilege that can be granted to executables or processes. Misassigned powerful capabilities on a binary can allow privilege escalation.

## Why it matters

They are an easy-to-miss alternative to SUID. A review that only checks SUID files misses them.

## Core concepts

- **Examples**: `cap_net_bind_service` (low ports), `cap_dac_read_search` (bypass read checks), `cap_setuid` (change UID).
- **File capabilities**: stored on the executable; list with `getcap -r / 2>/dev/null` in a lab.
- **Dangerous ones**: those that bypass file permissions or change identity.
- **Containers**: capabilities also define what a container process may do ([Container security boundaries](../topics/container-security-boundaries/)).

## How it works

Enumerate files with capabilities, identify the dangerous ones and think through what the binary could do with that power. Compare to what the program legitimately needs.

## Worked example

A lab interpreter is given `cap_setuid`. Because an interpreter can run arbitrary logic, the capability is effectively root. The correct design is a small dedicated binary with only the capability it needs, or none.

## Where to learn (free resources)

capabilities(7) man page, HackTricks capabilities page, TryHackMe privilege-escalation rooms.

## Attack scenarios

A capability granted to a flexible program (an interpreter, a file tool) works as a hidden root path that SUID-only reviews miss, and inside containers excess capabilities weaken the isolation boundary.

## Defences

Grant the minimum capability to the minimum program, never to interpreters or editors, drop capabilities in containers, and audit with `getcap`.

## Revision questions

- Why is `cap_setuid` on an interpreter dangerous?
- How do you list file capabilities?
