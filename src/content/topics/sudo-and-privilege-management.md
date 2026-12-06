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
  "depth": "deep",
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
  "lastReviewed": "2026-12-06"
}
---
## In plain words

sudo lets approved users run specific commands as root, logged and controlled, instead of sharing the root password.

## Definition

sudo is a policy-driven privilege delegation tool configured in `/etc/sudoers`, supporting per-command rules, passwords, environment control and logging.

## Why it matters

Correct sudo policy is the safe way to grant admin; wrong policy is a top escalation route ([Sudo misconfiguration](../topics/sudo-misconfiguration/)).

## Mental model

sudo is a locked logbook, not just a permission switch: every entry in `/etc/sudoers` is a promise about exactly what gets run as root, by whom, and the moment that promise is written loosely, it stops meaning anything.

## Deep dive

The security of sudo lives entirely in the precision of its rules, not in sudo itself. A rule naming a specific binary with a full path (`/usr/bin/systemctl restart nginx`) is safe; the same rule without an absolute path, with a wildcard, or naming an interpreter/editor (`vim`, `less`, `python3`, `find`) is not — almost all of these programs have a documented, intentional way to drop into a shell or execute arbitrary commands, and once that shell inherits sudo's elevated context, the restriction was theater. `sudo -l` is the single most important recon command on any Linux box: it tells you, as the current user, exactly which rules apply to you, which is both the quickest privesc check and the exact command every CTF and real-world Linux box gets checked with first.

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

## Whitebox: source to sink

```text
# Vulnerable sudoers entry — looks restrictive, isn't
user ALL=(ALL) NOPASSWD: /usr/bin/find

# GTFOBins-documented escape for `find` (conceptual — illustrates the
# *category* of risk a permissive binary allowlist creates, not a
# ready payload): find supports an -exec flag that runs an arbitrary
# command, inheriting the privilege find was invoked with.

# Fixed: either remove find from sudoers entirely, or pin the exact
# arguments it may run with no wildcard and no interpreter/editor
# ever listed in a NOPASSWD rule.
user ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart nginx
```

## Practise this (labs, in order)

1. **GTFOBins** (https://gtfobins.github.io/) catalogues exactly which binaries have a documented sudo/SUID escape and why — read it to recognise risky entries, not to memorise payloads.
2. **TryHackMe: Linux PrivEsc rooms**: https://tryhackme.com/ — run `sudo -l` on the provided box and reason about each line before trying anything.

## Chains

A low-privilege foothold from an unrelated web bug, combined with a `sudo -l` entry allowing an editor or interpreter with no argument restriction, is one of the single most common full-root chains in real-world Linux engagements and CTFs alike.

## Study real reports

**HackerOne Hacktivity**, search **"privilege escalation"**, **"sudo"**: https://hackerone.com/hacktivity

## Interview questions

1. Why is `sudo -l` the first command you run on any new foothold?
2. Why does naming an interpreter in a NOPASSWD rule defeat the restriction?
3. What's the difference between a wildcard path and an absolute path in a sudoers rule, security-wise?

## Revision questions

- What does `sudo -l` show?
- Why avoid `ALL`?
