---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Users and privilege",
  "title": "Linux users and groups",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 30,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "file-permissions",
    "sudo-and-privilege-management",
    "suid-sgid-and-sticky-bit",
    "pluggable-authentication-modules-pam"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "id",
    "groups",
    "useradd",
    "usermod",
    "getent",
    "passwd"
  ],
  "tools": [],
  "references": [
    {
      "title": "man7: passwd(5)",
      "url": "https://man7.org/linux/man-pages/man5/passwd.5.html",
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

Every file and process on Linux belongs to a user and a group. Root (UID 0) is the all-powerful user.

## Definition

Accounts and groups are defined in `/etc/passwd`, `/etc/shadow` (hashes) and `/etc/group`; each has numeric UID/GID used for access decisions.

## Why it matters

Privilege reviews start with who is in `sudo`, `docker`, `adm`, `disk` and similar groups, because those groups are root in disguise.

## Core concepts

- **UID 0**: root.
- **/etc/shadow**: password hashes, root-readable.
- **Primary and supplementary groups**.
- **System vs human accounts**.
- **Dangerous groups**: sudo, docker, disk, adm.

## How it works

1. Login authenticates the account.
2. Process gets UID/GID and groups.
3. Kernel checks file permission bits.
4. `sudo` can switch identity by rule.

## Worked example

`id`, `groups` and `getent group sudo` in a lab; note which groups your user belongs to and what each grants.

## Attack scenarios

Membership in `docker` or `disk` can give root; world-readable shadow files expose hashes.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least privilege, remove stale accounts, audit group membership, protect `/etc/shadow`.

## Revision questions

- Why is the docker group risky?
- What is stored in /etc/shadow?
