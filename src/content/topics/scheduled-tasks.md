---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Scheduled tasks",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 273,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-services",
    "windows-service-misconfiguration",
    "windows-acl",
    "windows-privileges"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "schtasks"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Windows scheduled tasks",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Microsoft: Task Scheduler",
      "url": "https://learn.microsoft.com/windows/win32/taskschd/task-scheduler-start-page",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Windows Task Scheduler runs programs at set times or events, often as SYSTEM. If a normal user can change what a task runs, they change what SYSTEM executes.

## Definition

Weak permissions on scheduled tasks, their actions or the files and folders they reference, enabling modification of privileged execution.

## Why it matters

Tasks are unattended and privileged, and used by admins and attackers for persistence. Auditing them is routine in privilege reviews and incident response.

## Core concepts

- **Task definition and principal**: who it runs as.
- **Actions**: programs and arguments.
- **Triggers**: schedule, logon, event.
- **ACLs**: on the task and on referenced files.
- **Persistence**: tasks as a place to hide.

## How it works

1. List tasks with `schtasks /query /fo LIST /v` in your lab.
2. Note principal, action path and triggers.
3. Check ACLs on the action files and folders.
4. Flag anything running as SYSTEM from a writable path.

## Worked example

A lab task runs `C:\Tools\cleanup.cmd` as SYSTEM, and `Users` have write access to `C:\Tools`. Fix: restrict permissions, move to a protected path.

## Attack scenarios

Standard users alter task actions for SYSTEM execution; attackers create tasks for persistence.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Protected paths and ACLs, least-privilege task accounts, audit task creation and changes (event logs), regular review.

## Revision questions

- What makes a scheduled task a risk?
- Which log events show task creation?
