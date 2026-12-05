---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Virtualization",
  "title": "Containers",
  "difficulty": "beginner",
  "importance": "recommended",
  "tier": "compact",
  "order": 19,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "container-security-boundaries",
    "virtualization",
    "namespaces",
    "docker-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "docker-ps",
    "docker-run",
    "docker-images",
    "docker-exec"
  ],
  "tools": [],
  "references": [
    {
      "title": "Docker documentation: containers",
      "url": "https://docs.docker.com/get-started/",
      "kind": "official"
    },
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A container packages an app with its dependencies and runs it as an isolated process, sharing the host's kernel.

## Definition

Containers use kernel namespaces, cgroups and capabilities to isolate processes and limit resources, using layered images.

## Why it matters

Containers are everywhere in modern deployments; their isolation is weaker than VMs and depends on configuration ([Container security boundaries](../topics/container-security-boundaries/)).

## Core concepts

- **Images and layers**.
- **Namespaces and cgroups**.
- **Shared kernel**.
- **Registries**: supply-chain risk.
- **Runtime configuration**.

## How it works

1. Image is pulled.
2. Runtime creates namespaces/cgroups.
3. Process starts inside.
4. Networking and volumes are attached.

## Worked example

Run a throwaway container in a lab and compare `ps` inside and outside to see the namespace view.

## Attack scenarios

Vulnerable images, secrets baked into layers and privileged containers lead to host compromise.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Scan images, run non-root, drop capabilities, no privileged mode, trusted registries.

## Revision questions

- Why is a container not a VM?
- What is a supply-chain risk for images?
