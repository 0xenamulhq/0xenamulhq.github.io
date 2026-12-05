---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Processes and services",
  "title": "Process management",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 33,
  "prerequisites": [
    "processes-and-threads"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "processes-and-threads",
    "signals",
    "services-and-systemd",
    "linux-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ps",
    "top",
    "kill",
    "pstree",
    "nice",
    "pkill"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: ps and proc",
      "url": "https://man7.org/linux/man-pages/man5/proc.5.html",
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

A process is a running program. You can list them, pause them, stop them and change how much CPU they get.

## Definition

Linux processes have PIDs, parents, states, owners and resource limits, managed with tools like `ps`, `top` and signals.

## Why it matters

Seeing which processes run as root, with what arguments, is a core enumeration and detection step; process arguments can leak secrets.

## Core concepts

- **PID/PPID**.
- **States**: running, sleeping, zombie.
- **Foreground/background jobs**.
- **Priorities and nice**.
- **/proc/<pid>**: details.

## How it works

1. Shell forks a child.
2. Child execs the program.
3. Kernel schedules it.
4. Parent waits or continues.

## Worked example

`ps aux --forest` in a lab; note which processes run as root and any with credentials in their command line.

## Attack scenarios

Secrets in command-line arguments are visible to other users; root-run processes reading user-writable files are escalation leads.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Pass secrets via files or environment with care, hidepid on /proc where suitable, least-privilege services.

## Revision questions

- Why are secrets in arguments risky?
- What does PPID tell you?
