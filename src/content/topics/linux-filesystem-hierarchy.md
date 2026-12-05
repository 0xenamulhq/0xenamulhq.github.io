---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Linux filesystem hierarchy",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 22,
  "prerequisites": [
    "filesystems"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "files-and-directories",
    "absolute-and-relative-paths",
    "linux-architecture",
    "file-permissions"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ls",
    "tree"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: hier(7)",
      "url": "https://man7.org/linux/man-pages/man7/hier.7.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux Fundamentals",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Linux puts files in a standard tree starting at `/`. Knowing what lives where tells you where configs, logs, binaries and secrets hide.

## Definition

The Filesystem Hierarchy Standard layout: `/etc` configs, `/var` variable data and logs, `/home` users, `/usr` programs, `/bin` and `/sbin` essential binaries, `/tmp` temporary files, `/proc` and `/sys` kernel views.

## Why it matters

Testers read `/etc`, `/var/log`, `/home` and `/tmp` first; defenders protect them. The layout also explains where writable locations are.

## Core concepts

- **/etc**: system configuration.
- **/var/log**: logs.
- **/home and /root**: user data.
- **/tmp and /dev/shm**: world-writable scratch.
- **/proc**: process and kernel information.

## How it works

1. A path is resolved from `/` or the current directory.
2. Each directory entry maps to an inode.
3. Permissions are checked at each step.
4. Mounts attach other filesystems.

## Worked example

`ls /etc`, `ls /var/log`, `ls -ld /tmp` in a lab; note `/tmp` shows the sticky bit.

## Attack scenarios

World-writable dirs, readable configs with passwords and forgotten backups in `/var` are common findings.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Tight permissions on `/etc` and `/var`, `noexec,nosuid` on temp mounts, log protection.

## Revision questions

- Where do logs live?
- Why is `/tmp` special?
