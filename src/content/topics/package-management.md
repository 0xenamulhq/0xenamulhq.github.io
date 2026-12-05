---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "Package management",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 39,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "apt-and-dpkg",
    "linux-distributions",
    "linux-security-hardening"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "apt-update",
    "apt-upgrade",
    "apt-install",
    "dpkg-l"
  ],
  "tools": [],
  "references": [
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

Package managers install, update and remove software and track what is installed. They are also how you apply security patches.

## Definition

Systems such as APT/dpkg (Debian/Ubuntu/Kali), RPM/DNF (Fedora/RHEL) and others install signed packages from repositories and resolve dependencies.

## Why it matters

Patching is the highest-value defence; package signing and repository trust are supply-chain issues.

## Core concepts

- **Repositories and signatures**.
- **Dependency resolution**.
- **Updates vs upgrades**.
- **Package inventory for audits**.
- **Third-party repos**: added risk.

## How it works

1. Update package lists.
2. Resolve dependencies.
3. Verify signatures.
4. Install or upgrade.

## Worked example

On a lab VM run `apt update` then `apt list --upgradable` and read what would change.

## Attack scenarios

Unsigned or malicious repositories and outdated packages are common supply-chain and exposure issues.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Automatic security updates, trusted signed repositories, inventories, vulnerability scanning.

## Revision questions

- Why do package signatures matter?
- What is a package inventory used for?
