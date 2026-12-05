---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "Container vulnerabilities",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 369,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "container-security-boundaries",
    "docker-security",
    "containers",
    "kubernetes-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "trivy",
    "grype",
    "docker-inspect"
  ],
  "tools": [],
  "references": [
    {
      "title": "Docker docs: Docker security",
      "url": "https://docs.docker.com/engine/security/",
      "kind": "official"
    },
    {
      "title": "Kubernetes Goat: deliberately vulnerable cluster lab",
      "url": "https://github.com/madhuakula/kubernetes-goat",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Cloud pentesting",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Containers inherit problems from their images, their configuration and the shared kernel.

## Definition

Weaknesses in container images (outdated packages, embedded secrets), runtime configuration (privileged mode, mounts) and the shared host kernel.

## Why it matters

These are common findings in cloud-native assessments and the first things scanners flag.

## Core concepts

- **Vulnerable base images**.
- **Secrets in layers**.
- **Privileged and capability-heavy containers**.
- **Host mounts and runtime socket**.
- **Kernel sharing**.

## How it works

1. Scan the image.
2. Review how it is run.
3. Check mounts, user and capabilities.
4. Fix and rescan.

## Worked example

Scan an image with `trivy image <name>` in a lab and review the highest-severity findings; then inspect a container with `docker inspect`.

## Attack scenarios

Escaping or abusing an over-privileged container can reach the host or cluster.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Minimal images, non-root, drop capabilities, scan in CI, no host mounts.

## Revision questions

- What do image scanners find?
- Which runtime options are dangerous?
