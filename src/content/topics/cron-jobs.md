---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Processes and services",
  "title": "Cron jobs",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 36,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b9-privilege-escalation"
  ],
  "related": [
    "cron-job-misconfiguration",
    "services-and-systemd",
    "logs-and-journald"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ps",
    "cat"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: crontab(5)",
      "url": "https://man7.org/linux/man-pages/man5/crontab.5.html",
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

Cron runs commands on a schedule: nightly backups, log cleanup, anything repetitive.

## Definition

The cron daemon executes entries from `/etc/crontab`, `/etc/cron.d`, `/etc/cron.*` and per-user crontabs, with five time fields and a command.

## Why it matters

Scheduled jobs run unattended, often as root, so their scripts and paths are a standard review target ([Cron job misconfiguration](../topics/cron-job-misconfiguration/)).

## Core concepts

- **Five time fields**.
- **System vs user crontabs**.
- **Environment**: minimal, set `PATH`.
- **Output handling**: mail or logs.
- **systemd timers as alternative**.

## How it works

1. cron wakes each minute.
2. Matches entries to the time.
3. Runs the command as the owner.
4. Logs the run.

## Worked example

Read `/etc/crontab` in a lab and check ownership and permissions of every script it references.

## Attack scenarios

Writable scripts, relative paths and wildcards in privileged jobs lead to privilege gain.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Root-owned non-writable scripts, absolute paths, dedicated users, monitoring.

## Revision questions

- Why must scripts be non-writable?
- What does the fifth field mean?
