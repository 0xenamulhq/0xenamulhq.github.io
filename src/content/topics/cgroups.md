---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "cgroups",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 367,
  "prerequisites": [
    "processes-and-threads"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "namespaces",
    "containers",
    "container-isolation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "man7: cgroups(7)",
      "url": "https://man7.org/linux/man-pages/man7/cgroups.7.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Cgroups limit how much CPU, memory and I/O a group of processes can use.

## Definition

Kernel feature for resource accounting and limiting of process groups, used by containers and systemd.

## Why it matters

Without limits one container can starve others (denial of service).

## Core concepts

- **CPU, memory, I/O controllers**.
- **Hierarchy**.
- **Limits and reservations**.
- **OOM behaviour**.
- **systemd integration**.

## How it works

1. Group is created with limits.
2. Processes are added.
3. Kernel enforces the limits.
4. Exceeding memory triggers OOM.

## Worked example

Run a container with `--memory=128m` and watch it get killed when it exceeds the limit.

## Attack scenarios

Missing limits enable resource exhaustion by a compromised or abusive workload.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Set CPU/memory limits, monitor usage.

## Revision questions

- What do cgroups control?
- Why set memory limits?
