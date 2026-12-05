---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "APT and DPKG",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 40,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "package-management",
    "linux-distributions",
    "linux-security-hardening"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "apt-update",
    "apt-install",
    "apt-remove",
    "apt-purge",
    "apt-search",
    "apt-autoremove",
    "dpkg-l",
    "dpkg-i"
  ],
  "tools": [],
  "references": [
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

APT is the friendly front end; dpkg is the engine that actually unpacks `.deb` files on Debian-based systems like Kali and Ubuntu.

## Definition

APT resolves dependencies and fetches packages from configured repositories; dpkg installs, removes and queries individual `.deb` packages.

## Why it matters

You use these constantly on Kali and servers, and package listings help audit what is installed.

## Core concepts

- **/etc/apt/sources.list**.
- **apt update/upgrade/install/remove/purge**.
- **dpkg -l and -i**.
- **Held and pinned packages**.
- **GPG keys for repos**.

## How it works

1. `apt update` refreshes metadata.
2. `apt install` resolves and downloads.
3. dpkg unpacks and configures.
4. Scripts run as root during install.

## Worked example

Use `apt search` and `dpkg -l | grep openssh` in a lab to see how a package is tracked.

## Attack scenarios

Installing from untrusted sources runs maintainer scripts as root.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use official repositories, verify keys, avoid `curl | sudo bash`.

## Revision questions

- apt vs dpkg?
- Why are install scripts a risk?
