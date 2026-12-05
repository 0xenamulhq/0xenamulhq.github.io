---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Linux distributions",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "full",
  "order": 21,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-architecture",
    "package-management",
    "apt-and-dpkg"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "uname"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kali Linux documentation",
      "url": "https://github.com/",
      "kind": "tutorial"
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

A distribution (distro) bundles the Linux kernel with tools, a package manager and defaults. Kali, Ubuntu and Debian are examples.

## Definition

Distros differ in packaging (APT, RPM), release model, defaults and target use; security-focused distros (Kali, Parrot) bundle testing tools.

## Why it matters

You will meet different distros on targets; knowing package, path and config differences saves time.

## Core concepts

- **Debian family**: Debian, Ubuntu, Kali.
- **Red Hat family**: RHEL, Fedora, Rocky.
- **Rolling vs fixed release**.
- **Init system and defaults**.
- **Hardened distros**.

## How it works

1. Choose a base.
2. Package manager installs software.
3. Defaults set config and security policy.
4. Updates follow the distro's cycle.

## Worked example

Check `cat /etc/os-release` on lab VMs of two distros and note package manager and default services.

## Attack scenarios

Distro-specific defaults (open ports, sudo group names) change what you find.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use supported releases, apply updates, remove defaults you do not need.

## Revision questions

- Debian vs Red Hat families?
- Why check os-release?
