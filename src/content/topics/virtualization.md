---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Virtualization",
  "title": "Virtualization",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 17,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "hypervisors",
    "containers",
    "computer-architecture",
    "operating-system-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "lscpu"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Docker documentation: containers vs VMs",
      "url": "https://docs.docker.com/get-started/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Virtualisation lets one physical machine pretend to be several. Each virtual machine thinks it has its own hardware.

## Definition

Using software (and CPU extensions) to run multiple isolated virtual machines on shared hardware, each with its own OS.

## Why it matters

Labs, cloud and enterprise all rely on it; VM isolation is stronger than process isolation but not perfect.

## Core concepts

- **Guest and host**.
- **Hardware-assisted virtualisation**.
- **Snapshots**.
- **Virtual networking**.
- **VM escape**: rare but serious.

## How it works

1. Hypervisor allocates virtual CPU, RAM, disk, NIC.
2. Guest OS runs on them.
3. Hypervisor traps privileged operations.
4. Snapshots capture state.

## Worked example

Build a two-VM lab with a host-only network and a snapshot you can roll back after testing.

## Attack scenarios

Hypervisor escapes and shared-resource side channels threaten isolation.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Patch hypervisors, isolate management networks, limit guest tooling and shared folders.

## Revision questions

- Why use snapshots in labs?
- What is a VM escape?
