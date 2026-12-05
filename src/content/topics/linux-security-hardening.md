---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Networking and security",
  "title": "Linux security hardening",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 46,
  "prerequisites": [
    "ownership-and-permissions",
    "ssh"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-users-and-groups",
    "ssh",
    "logs-and-journald",
    "services-and-systemd",
    "linux-privilege-escalation-concepts"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "find",
    "systemctl"
  ],
  "tools": [],
  "references": [
    {
      "title": "CIS Benchmarks (reference overview)",
      "url": "https://github.com/",
      "kind": "tutorial"
    },
    {
      "title": "man7: capabilities(7)",
      "url": "https://man7.org/linux/man-pages/man7/capabilities.7.html",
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

Hardening is closing the doors you learn to open: fewer services, tighter permissions, better logs.

## Definition

Systematic reduction of a Linux system's attack surface: patching, minimal services, strong authentication, least-privilege permissions, mandatory access control, auditing and secure defaults.

## Why it matters

Every privilege-escalation page here ends with a Linux hardening step; this is the consolidated checklist you use in reports.

## Core concepts

- **Patching**.
- **Minimal services and packages**.
- **SSH and sudo configuration**.
- **File permissions and mounts**.
- **SELinux/AppArmor and auditing**.

## How it works

1. Establish a baseline.
2. Apply controls.
3. Audit with checklists.
4. Monitor and re-test.

## Worked example

Walk your lab VM through a checklist: patches, SSH, sudoers, SUID list, listening ports, mount options.

## Attack scenarios

Without hardening, one weak service gives a foothold and one misconfiguration gives root.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Follow a benchmark (CIS), automate checks, review regularly.

## Revision questions

- Name five hardening steps.
- What is mandatory access control?
