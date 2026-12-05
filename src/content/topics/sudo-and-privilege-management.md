---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Users and privilege",
  "title": "sudo and privilege management",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 31,
  "prerequisites": [
    "linux-users-and-groups"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sudo-misconfiguration",
    "linux-users-and-groups",
    "privileged-access-management-pam",
    "linux-security-hardening"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "sudo",
    "visudo",
    "id",
    "su"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: sudoers(5)",
      "url": "https://man7.org/linux/man-pages/man5/sudoers.5.html",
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

sudo lets approved users run specific commands as root, logged and controlled, instead of sharing the root password.

## Definition

sudo is a policy-driven privilege delegation tool configured in `/etc/sudoers`, supporting per-command rules, passwords, environment control and logging.

## Why it matters

Correct sudo policy is the safe way to grant admin; wrong policy is a top escalation route ([Sudo misconfiguration](../topics/sudo-misconfiguration/)).

## Core concepts

- **sudoers syntax**: user, host, runas, command.
- **NOPASSWD**.
- **Groups (sudo/wheel)**.
- **env_reset and secure_path**.
- **Logging**.

## How it works

1. User runs `sudo cmd`.
2. sudo checks the policy.
3. Authenticates if required.
4. Runs command as target user and logs it.

## Worked example

`sudo -l` on a lab account shows exactly what it may do; review each entry.

## Attack scenarios

Broad sudo rules or editors/interpreters allowed give a root shell.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Exact commands, no wildcards, `sudoedit`, passwords, logging, regular review.

## Revision questions

- What does `sudo -l` show?
- Why avoid `ALL`?
