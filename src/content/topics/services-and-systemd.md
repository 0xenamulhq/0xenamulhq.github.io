---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Processes and services",
  "title": "Services and systemd",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 35,
  "prerequisites": [
    "process-management"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-service-misconfiguration",
    "process-management",
    "cron-jobs",
    "logs-and-journald"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "systemctl",
    "journalctl"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: systemd.service(5)",
      "url": "https://man7.org/linux/man-pages/man5/systemd.service.5.html",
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

systemd starts and supervises Linux services. A unit file tells it what to run, as whom and when.

## Definition

systemd is the init system managing units (services, timers, sockets, mounts) described by unit files, with dependency ordering and sandboxing options.

## Why it matters

Unit files define privilege and persistence; reviews check `User=`, `ExecStart=`, writable paths and hardening directives.

## Core concepts

- **Unit types**: service, timer, socket, target.
- **ExecStart and User**.
- **Enable vs start**.
- **Sandboxing**: `ProtectSystem`, `NoNewPrivileges`.
- **journald logs**.

## How it works

1. systemd boots and reads units.
2. Starts them in dependency order.
3. Supervises and restarts per policy.
4. Logs go to the journal.

## Worked example

Use the 'create and inspect a systemd service' lab here: write a unit, enable it and read `systemctl status` and `journalctl -u`.

## Attack scenarios

Writable unit files or binaries and services running as root with no sandbox become persistence or escalation.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Root-owned units, dedicated users, sandbox directives, monitor changes.

## Revision questions

- Enable vs start?
- Which directives reduce privilege?
