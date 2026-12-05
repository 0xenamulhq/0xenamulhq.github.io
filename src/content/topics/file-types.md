---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "File types",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 25,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "files-and-directories",
    "linux-filesystem-hierarchy",
    "hidden-files"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "file",
    "ls",
    "stat"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: inode(7)",
      "url": "https://man7.org/linux/man-pages/man7/inode.7.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Linux files come in kinds: regular files, directories, links, device files, sockets and pipes.

## Definition

File types (`-`, `d`, `l`, `c`, `b`, `s`, `p`) shown by `ls -l`, plus content types detected by `file`.

## Why it matters

Recognising types avoids mistakes (a socket is not a file you can cat) and exposes interesting items like world-writable sockets.

## Core concepts

- **Regular, directory, symlink**.
- **Character/block devices**.
- **Sockets and FIFOs**.
- **Magic numbers** for content type.
- **Extensions are not trust**.

## How it works

1. Kernel stores type in the inode.
2. `ls -l` shows the first character.
3. `file` inspects content.
4. Tools handle each type differently.

## Worked example

`ls -l /dev | head` and `file /bin/ls` in a lab; note the type characters.

## Attack scenarios

Misidentified upload types and exposed sockets are recurring issues.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Verify content type server-side, restrict socket permissions.

## Revision questions

- What does `l` mean in `ls -l`?
- Why not trust extensions?
