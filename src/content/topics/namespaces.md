---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "Namespaces",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 366,
  "prerequisites": [
    "containers"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "containers",
    "cgroups",
    "container-isolation",
    "container-security-boundaries"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "man7: namespaces(7)",
      "url": "https://man7.org/linux/man-pages/man7/namespaces.7.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Namespaces give a process its own view of the system: its own process list, network, mounts and hostname.

## Definition

Kernel feature isolating resources: PID, network, mount, UTS, IPC, user and cgroup namespaces.

## Why it matters

They are the core of container isolation; sharing a namespace with the host weakens it.

## Core concepts

- **PID, NET, MNT, UTS, IPC, USER**.
- **Per-container views**.
- **Host namespace sharing**.
- **User namespaces**.
- **Entering namespaces**.

## How it works

1. Process is created with new namespaces.
2. It sees only its own resources.
3. The kernel translates between views.
4. Flags can share host namespaces.

## Worked example

Compare `ps` inside a container with `ps` on the host to see PID namespace separation.

## Attack scenarios

Containers started with `--pid=host` or `--net=host` can see or touch host resources.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Avoid host namespaces, use user namespaces, least privilege.

## Revision questions

- What does the PID namespace do?
- Why avoid `--net=host`?
