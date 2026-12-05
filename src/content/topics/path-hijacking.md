---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "PATH hijacking",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 264,
  "prerequisites": [
    "bash-environment"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-environment-variable-risks",
    "cron-job-misconfiguration",
    "environment-variables",
    "linux-privilege-escalation-concepts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ls",
    "cat"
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

When a program runs another program by bare name (`tar`, not `/usr/bin/tar`), the system searches directories in `PATH` in order. If an attacker-controlled directory comes first, their program runs instead.

## Definition

PATH hijacking (search-path hijacking) is the abuse of a privileged process that resolves an executable via a `PATH` containing a writable or attacker-influenced directory before the legitimate location.

## Why it matters

It affects scripts, SUID programs, services and cron jobs, and is a classic cause of local privilege escalation and a common code-review finding.

## Core concepts

- **PATH order**: left to right, first match wins.
- **Relative command names**: the vulnerable pattern.
- **Writable directories**: in or before the real path ([Writable directories](../topics/writable-directories/)).
- **Environment reset**: `sudo` and services should set a safe `PATH`.

## How it works

Review privileged scripts and programs for commands called without absolute paths, and check whether any directory in the effective `PATH` is writable by non-root.

## Worked example

A root script calls `date` without a full path, and its `PATH` begins with a user-writable directory. Fix: call `/bin/date`, set `PATH` explicitly at the top, and remove the writable directory from `PATH`.

## Where to learn (free resources)

HackTricks, bash environment topics here, secure scripting guides.

## Attack scenarios

A privileged script or service that trusts a writable search path runs the attacker's program instead of the real one, with the privileges of the caller (cron, service or sudo).

## Defences

Absolute paths for commands, explicit sanitised `PATH`, no `.` or user directories in root's `PATH`, `secure_path` in sudoers, code review of privileged scripts.

## Revision questions

- Why does a bare command name matter?
- What should a privileged script set first?
