---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Users and privilege",
  "title": "SUID, SGID and sticky bit",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 29,
  "prerequisites": [
    "ownership-and-permissions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "file-permissions",
    "suid-and-sgid-abuse",
    "linux-users-and-groups",
    "writable-directories"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "chmod",
    "find",
    "stat",
    "ls"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: chmod and special bits",
      "url": "https://man7.org/linux/man-pages/man2/chmod.2.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Linux hardening and privesc",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Three special permission bits change normal rules: SUID runs a program as its owner, SGID as its group, and the sticky bit stops people deleting each other's files in a shared folder.

## Definition

Special mode bits on files and directories: setuid (4000), setgid (2000), sticky (1000), shown as `s`, `s` and `t` in `ls -l`.

## Why it matters

These bits are intended features and the source of classic privilege escalations if applied to the wrong program.

## Core concepts

- **setuid**: execute with owner's effective UID.
- **setgid**: group effective ID; on dirs, new files inherit group.
- **sticky bit**: only owner can delete in a directory.
- **Octal notation**.
- **nosuid mounts**.

## How it works

1. Program is executed.
2. Kernel sets effective UID from the file owner if setuid.
3. Process runs with those rights.
4. Sticky directory restricts deletion.

## Worked example

`ls -ld /tmp` shows `t`; `ls -l /usr/bin/passwd` shows `s` in the owner field. Search with `find / -perm -4000 -type f 2>/dev/null` on your VM.

## Attack scenarios

Non-standard SUID binaries and SUID on interpreters give a path to root ([SUID and SGID abuse](../topics/suid-and-sgid-abuse/)).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Audit SUID/SGID files, `nosuid` mounts, remove unneeded bits, monitor changes.

## Revision questions

- What does `s` in the owner field mean?
- Why does /tmp have the sticky bit?
