---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "Docker security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 370,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "container-vulnerabilities",
    "docker-architecture",
    "container-isolation",
    "images-and-containers"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "docker-inspect",
    "trivy"
  ],
  "tools": [],
  "references": [
    {
      "title": "Docker docs: Docker security best practices",
      "url": "https://docs.docker.com/build/building/best-practices/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Docker hardening: safe images, safe runtime flags and a protected daemon.

## Definition

Controls for the Docker daemon, images and runtime: non-root users, minimal images, capability dropping, read-only filesystems, secrets handling and image scanning.

## Why it matters

A secure default configuration is what you recommend in reports.

## Core concepts

- **Non-root user**.
- **Minimal base images**.
- **Drop capabilities**.
- **Read-only root filesystem**.
- **Secrets outside images**.

## How it works

1. Build minimal images.
2. Run non-root with limited capabilities.
3. Scan images.
4. Protect the daemon.

## Worked example

Harden a sample Dockerfile: non-root user, multi-stage build, no secrets; verify with `trivy`.

## Attack scenarios

Misconfigured Docker leads to host takeover via mounts, socket or privileged mode.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Follow the CIS Docker benchmark, scan images, restrict daemon access.

## Revision questions

- List five Docker hardening steps.
- Why use multi-stage builds?
