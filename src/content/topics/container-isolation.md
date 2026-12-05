---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "Container isolation",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 368,
  "prerequisites": [
    "namespaces"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "container-security-boundaries",
    "namespaces",
    "cgroups",
    "docker-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Docker docs: Docker security",
      "url": "https://docs.docker.com/engine/security/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

How well a container is walled off depends on layered controls, not one switch.

## Definition

Combined isolation mechanisms: namespaces, cgroups, capabilities, seccomp, AppArmor/SELinux, read-only filesystems and user remapping.

## Why it matters

Reviewing which layers are enabled tells you how far a container compromise can reach.

## Core concepts

- **Namespaces and cgroups**.
- **Seccomp and LSMs**.
- **Capabilities**.
- **Rootless**.
- **Sandboxed runtimes**.

## How it works

1. Runtime applies defaults.
2. Profiles restrict syscalls and access.
3. Capabilities are dropped.
4. Extra sandboxing adds a layer.

## Worked example

Run a container with `--cap-drop=ALL` and the default seccomp profile and list what stops working.

## Attack scenarios

Weak isolation turns a code-execution bug into a host compromise.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Defaults plus drop-all capabilities, read-only root, rootless, sandboxed runtimes for untrusted code.

## Revision questions

- Name four isolation layers.
- Why use rootless containers?
