---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Containers",
  "title": "Docker architecture",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 364,
  "prerequisites": [
    "containers"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "containers",
    "images-and-containers",
    "docker-security",
    "namespaces"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "docker-ps",
    "docker-images",
    "docker-run",
    "docker-inspect"
  ],
  "tools": [],
  "references": [
    {
      "title": "Docker docs: Docker overview",
      "url": "https://docs.docker.com/get-started/docker-overview/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Docker has a client, a daemon, images and registries. The daemon does the real work, usually as root.

## Definition

The Docker client talks to the Docker daemon (dockerd), which manages images, containers, networks and volumes via containerd/runc.

## Why it matters

Access to the Docker socket or the `docker` group equals root on the host.

## Core concepts

- **Client and daemon**.
- **Images, containers, registries**.
- **containerd and runc**.
- **Volumes and networks**.
- **Docker socket**.

## How it works

1. Client sends a command.
2. Daemon pulls or builds the image.
3. Runtime creates the container.
4. Daemon manages lifecycle.

## Worked example

`docker ps` and `docker images` in a lab, then read where the daemon socket lives and who can access it.

## Attack scenarios

A mounted `/var/run/docker.sock` lets a container control the host.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Restrict the `docker` group, never mount the socket, use rootless Docker.

## Revision questions

- Why is the docker group risky?
- What does the daemon do?
