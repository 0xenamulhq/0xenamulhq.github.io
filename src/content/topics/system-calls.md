---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "System calls",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 12,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kernel-and-user-mode",
    "operating-system-architecture",
    "processes-and-threads",
    "filesystems"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "strings"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: syscalls(2)",
      "url": "https://man7.org/linux/man-pages/man2/syscalls.2.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

System calls are how programs ask the kernel to do things: open a file, create a process, send network data.

## Definition

The kernel's API for user programs (e.g. open, read, write, execve, mmap), invoked through a controlled transition into kernel mode.

## Why it matters

Monitoring and restricting syscalls (seccomp, tracing) is a core hardening and analysis technique.

## Core concepts

- **Syscall numbers and arguments**.
- **Libc wrappers**.
- **strace/ltrace**.
- **seccomp filters**.
- **Auditing**.

## How it works

1. Program calls a library wrapper.
2. Wrapper triggers a syscall.
3. Kernel validates and acts.
4. Return value goes back.

## Worked example

Run `strace -c ls` (lab) to see which system calls a simple command makes and how often.

## Attack scenarios

Dangerous syscalls from compromised processes are what sandboxes aim to restrict.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Apply seccomp profiles in containers and services, audit syscalls on sensitive hosts.

## Revision questions

- What does seccomp do?
- Why trace syscalls during analysis?
