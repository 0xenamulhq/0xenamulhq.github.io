---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Cron job misconfiguration",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 263,
  "prerequisites": [
    "cron-jobs"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cron-jobs",
    "linux-privilege-escalation-concepts",
    "writable-directories",
    "path-hijacking"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ps",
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

Cron runs scheduled jobs, often as root. If a root-owned job runs a script or a program that a normal user can modify, then whatever that user writes will run as root at the next tick.

## Definition

A cron misconfiguration is a scheduled job whose command, script, interpreter path or working directory can be modified by a lower-privileged user, or whose wildcard arguments can be influenced.

## Why it matters

Cron jobs run unattended with high privilege and are often written quickly and forgotten. It is a classic review item.

## Core concepts

- **Locations**: `/etc/crontab`, `/etc/cron.*`, user crontabs, systemd timers.
- **Writable script or directory**: the main flaw.
- **Relative paths and PATH**: a job calling a command by bare name relies on `PATH` ([PATH hijacking](../topics/path-hijacking/)).
- **Wildcards**: unquoted `*` in a command can be influenced by filenames.
- **Visibility**: watching processes over time reveals jobs not shown in files.

## How it works

On your lab host, read the cron configuration, check ownership and permissions of every script and directory referenced, and ask who can write them. Watch running processes to catch hidden schedules.

## Worked example

A lab root cron job runs `/opt/backup.sh`, which is world-writable. Anyone could alter what root executes. Fix: owner root, mode 750, not writable by others, and directory protected.

## Where to learn (free resources)

HackTricks cron section, the "create and inspect a systemd service" lab here, TryHackMe privilege-escalation rooms.

## Attack scenarios

A writable root-run script lets any user who gains a foothold wait for the next run and have their change executed as root, giving quiet, repeatable privilege gain and persistence.

## Defences

Root-owned, non-writable scripts and directories, absolute paths, quoted arguments, run jobs as dedicated low-privilege users, monitor file changes and job output.

## Revision questions

- What makes a cron job exploitable?
- Why use absolute paths?
