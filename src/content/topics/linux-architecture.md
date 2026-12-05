---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Linux architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 20,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kernel-and-user-mode",
    "linux-filesystem-hierarchy",
    "system-calls",
    "linux-distributions"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "uname",
    "lsmod"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: Linux overview",
      "url": "https://man7.org/linux/man-pages/man7/",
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

Linux is a kernel plus the tools around it. The kernel manages hardware and enforces who can do what; everything else (shell, services, apps) runs on top and asks it for help.

## Definition

Linux architecture comprises the kernel (process, memory, filesystem, network and device management), system libraries, system services and user-space applications, separated by the user/kernel boundary and accessed through system calls.

## Why it matters

Every Linux security topic (permissions, privilege escalation, containers, hardening) is an application of this layering.

## Core concepts

- **Kernel space vs user space**.
- **System calls**: the API into the kernel.
- **Init/systemd**: starts services.
- **Everything is a file**: devices, sockets, processes appear in the filesystem.
- **Modules and drivers**.

## How it works

1. An app calls a library function.
2. The library makes a system call.
3. The kernel checks permissions and performs the action.
4. Result returns to the app.

## Worked example

Run `uname -a` and `lsmod` in a lab to see the kernel version and loaded modules, then `ps aux` to see user-space processes.

## Attack scenarios

Kernel bugs and loadable modules are the deepest escalation targets; user-space misconfigurations are the most common.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch the kernel, limit modules, least-privilege services, mandatory access control.

## Revision questions

- What is a system call?
- Why does 'everything is a file' help administrators?
