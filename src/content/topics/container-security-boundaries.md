---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Container security boundaries",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 269,
  "prerequisites": [
    "containers"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "containers",
    "docker-security",
    "namespaces",
    "cgroups",
    "linux-capabilities"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Docker security documentation",
      "url": "https://docs.docker.com/engine/security/",
      "kind": "official"
    },
    {
      "title": "HackTricks: Docker security",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A container is not a tiny virtual machine; it is a normal process with restrictions. How strong the walls are depends on how you start it.

## Definition

The isolation between a container and its host and other containers, enforced by namespaces, cgroups, capabilities, seccomp and mandatory access control, and weakened by privileged mode, host mounts and excess capabilities.

## Why it matters

A web bug that gives code execution inside a container is only the start; the boundary decides whether it ends there. Misconfigured boundaries are a frequent finding in cloud reviews.

## Core concepts

- **Namespaces**: separate views of processes, network, mounts.
- **cgroups**: resource limits.
- **Capabilities**: root power split into pieces ([Linux capabilities](../topics/linux-capabilities/)).
- **Privileged containers and host mounts**: remove isolation.
- **Runtime socket exposure**: control of the runtime equals host control.

## How it works

1. Inspect how a container is run (flags, mounts, user).
2. Check for privileged mode, extra capabilities, host namespaces.
3. Check what is mounted from the host.
4. Check whether the runtime socket is available inside.

## Worked example

In your own Docker lab compare a default container with one started with extra privileges; list capabilities and mounts in each and note how much more the second can reach.

## Attack scenarios

Code execution inside a poorly isolated container reaches host files, other containers or the runtime, leading to host takeover.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Run as non-root, drop capabilities, read-only filesystems, no privileged mode or host mounts unless essential, seccomp/AppArmor, never expose the runtime socket, keep runtime patched.

## Revision questions

- Why is a container not a VM?
- Which settings most weaken isolation?
