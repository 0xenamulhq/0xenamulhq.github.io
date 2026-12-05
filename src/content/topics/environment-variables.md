---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Operating systems",
  "title": "Environment variables",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 15,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b9-privilege-escalation"
  ],
  "related": [
    "bash-environment",
    "linux-environment-variable-risks",
    "processes-and-threads"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "echo",
    "printf"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: environ(7)",
      "url": "https://man7.org/linux/man-pages/man7/environ.7.html",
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

Environment variables are named settings handed from a parent process to its children: where to look for programs, which language to use, which proxy to go through.

## Definition

Key/value strings inherited by child processes, read by programs to adjust behaviour (`PATH`, `HOME`, `LANG`, proxy variables).

## Why it matters

Privileged programs that trust user-controlled variables can be steered; secrets in environment variables can leak ([Linux environment variable risks](../topics/linux-environment-variable-risks/)).

## Core concepts

- **Inheritance**.
- **PATH**.
- **Per-process view**: `/proc/<pid>/environ`.
- **Secrets in env**.
- **Resetting in privileged contexts**.

## How it works

1. Parent sets variables.
2. Child inherits a copy.
3. Program reads them at start or runtime.
4. Changes in a child do not affect the parent.

## Worked example

`env | sort` and `cat /proc/self/environ | tr '\0' '\n'` in a lab to see the real environment of a process.

## Attack scenarios

Environment poisoning against privileged helpers; secrets disclosed via process listings or logs.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Reset environments, avoid secrets in env where possible, restrict /proc visibility.

## Revision questions

- How are variables inherited?
- Why reset env in sudo?
