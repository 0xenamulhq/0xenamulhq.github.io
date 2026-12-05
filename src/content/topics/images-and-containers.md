---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "Images and containers",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 365,
  "prerequisites": [
    "docker-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "docker-architecture",
    "container-vulnerabilities",
    "containers"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "docker-images",
    "docker-run",
    "docker-build",
    "docker-ps"
  ],
  "tools": [],
  "references": [
    {
      "title": "Docker docs: Images and containers",
      "url": "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

An image is a read-only template; a container is a running instance of it.

## Definition

Images are layered filesystems built from Dockerfiles; containers add a writable layer and runtime configuration.

## Why it matters

Everything baked into an image layer (keys, tools, packages) is shipped with it and discoverable.

## Core concepts

- **Layers**.
- **Dockerfile**.
- **Tags and digests**.
- **Base images**.
- **Registries**.

## How it works

1. Dockerfile builds layers.
2. Image is tagged and pushed.
3. Container is started from it.
4. Writes go to a temporary layer.

## Worked example

Build a small image, then `docker history` it and look for anything sensitive left in a layer.

## Attack scenarios

Secrets in layers, mutable tags and unpinned bases cause supply-chain problems.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Multi-stage builds, pin by digest, scan, never `COPY` secrets.

## Revision questions

- Image vs container?
- Why pin by digest?
