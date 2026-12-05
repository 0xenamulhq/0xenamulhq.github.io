---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Virtualization",
  "title": "Hypervisors",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 18,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "virtualization",
    "containers",
    "operating-system-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: fundamentals modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A hypervisor is the software that creates and runs virtual machines.

## Definition

Type 1 (bare-metal, e.g. KVM, ESXi, Hyper-V) and Type 2 (hosted, e.g. VirtualBox, VMware Workstation) hypervisors manage virtual hardware and isolate guests.

## Why it matters

Choice affects attack surface, performance and how you build safe labs.

## Core concepts

- **Type 1 vs Type 2**.
- **vCPU/vRAM/virtual devices**.
- **Management interface**: protect it.
- **Guest tools**.
- **Nested virtualisation**.

## How it works

1. Hypervisor boots (or is launched by a host OS).
2. Creates VMs with virtual devices.
3. Schedules guests on physical CPUs.
4. Mediates I/O.

## Worked example

Create a Kali and a vulnerable VM in VirtualBox on a host-only network; confirm they can talk to each other but not to the internet.

## Attack scenarios

Management interface exposure and guest-to-host bugs.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch, isolate management, minimise shared features.

## Revision questions

- Type 1 vs Type 2?
- Why use a host-only network?
