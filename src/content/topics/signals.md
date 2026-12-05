---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Processes and services",
  "title": "Signals",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 34,
  "prerequisites": [
    "process-management"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "process-management",
    "processes-and-threads",
    "kernel-and-user-mode"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kill",
    "pkill"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: signal(7)",
      "url": "https://man7.org/linux/man-pages/man7/signal.7.html",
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

Signals are tiny messages sent to processes: stop, pause, reload, die.

## Definition

Asynchronous notifications such as SIGTERM (ask to exit), SIGKILL (force), SIGHUP (reload/hangup), SIGINT (Ctrl-C), SIGSTOP/SIGCONT.

## Why it matters

Understanding them helps with service control, debugging and with security behaviour (privileged handlers, race conditions).

## Core concepts

- **SIGTERM vs SIGKILL**.
- **Handlers**: programs can catch most signals.
- **Permissions**: you may signal only your processes unless root.
- **Job control**.
- **Service reloads**.

## How it works

1. Sender calls `kill(pid, sig)`.
2. Kernel delivers if permitted.
3. Process handles, ignores or dies.
4. Default action applies if no handler.

## Worked example

Start `sleep 300 &`, then `kill -TERM <pid>` and `kill -KILL <pid>` and note the difference with a program that traps TERM.

## Attack scenarios

Races around signal handlers and improper cleanup have caused vulnerabilities; the real exposure is usually services that mishandle reloads.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Handle SIGTERM gracefully, restrict who can signal privileged processes.

## Revision questions

- TERM vs KILL?
- Who may signal a root process?
