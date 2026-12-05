---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Processes and services",
  "title": "Logs and journald",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 37,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "services-and-systemd",
    "linux-security-hardening",
    "process-management"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "journalctl",
    "last",
    "lastlog",
    "dmesg",
    "tail",
    "grep"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: journalctl(1)",
      "url": "https://man7.org/linux/man-pages/man1/journalctl.1.html",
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

Linux records what happens in logs: logins, service starts, errors. They are where you look for evidence.

## Definition

System logs live in `/var/log` and the systemd journal (`journalctl`), covering authentication, kernel, services and applications.

## Why it matters

Defenders detect attacks in them; testers know what traces their actions leave and whether logging is adequate.

## Core concepts

- **auth.log/secure**: authentication events.
- **syslog/journal**: general events.
- **Retention and rotation**.
- **Remote forwarding**.
- **Permissions on logs**.

## How it works

1. Programs write via syslog or journal.
2. Journal indexes entries.
3. Rotation compresses old logs.
4. Collectors ship logs elsewhere.

## Worked example

`journalctl -u ssh --since today` and `last -a` in a lab; note failed and successful logins.

## Attack scenarios

Attackers delete or tamper with logs; world-readable logs may leak secrets.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Forward logs off-host, restrict permissions, alert on cleared logs.

## Revision questions

- Where are authentication events?
- Why forward logs off-host?
