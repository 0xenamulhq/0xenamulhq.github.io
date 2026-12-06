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
  "depth": "deep",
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
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Containers inherit problems from their images, their configuration and the shared kernel.

## Definition

Weaknesses in container images (outdated packages, embedded secrets), runtime configuration (privileged mode, mounts) and the shared host kernel.

## Why it matters

These are common findings in cloud-native assessments and the first things scanners flag.

## Mental model

A container is only as trustworthy as three things stacked on top of each other: the image it was built from, the privileges it was launched with, and the kernel it shares with every other container on the host.

## Deep dive

The most consequential container vulnerabilities are rarely exotic kernel escapes — they're mundane configuration choices made at `docker run` or in a Kubernetes pod spec: running as root inside the container (so any container-breakout bug hands the attacker root on the host too), mounting the Docker socket into a container (which is functionally equivalent to giving that container root on the host, since anyone who can talk to the Docker socket can launch a new privileged container), or granting capabilities like `SYS_ADMIN` that are rarely needed and broadly dangerous. Image-layer problems compound this: a base image with known-vulnerable packages, or a secret accidentally baked into an intermediate build layer (still recoverable even if a later layer deletes the file, because Docker layers are additive history, not a final filesystem snapshot).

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

## Whitebox: source to sink

```yaml
# Vulnerable: privileged, root, host Docker socket mounted
services:
  app:
    image: myapp:latest
    privileged: true                       # disables almost all container isolation
    user: root                             # no privilege drop inside the container
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock   # == root on the host

# Fixed: unprivileged, non-root, no host socket access
services:
  app:
    image: myapp:latest
    user: "1000:1000"                      # non-root
    cap_drop: ["ALL"]
    cap_add: ["NET_BIND_SERVICE"]           # only what's actually needed
    read_only: true
```

## Practise this (labs, in order)

1. **Kubernetes Goat**: a deliberately vulnerable cluster to practise against: https://github.com/madhuakula/kubernetes-goat
2. Run `trivy image <name>` against a public image you use and review what a real scanner flags as highest severity.

## Chains

A web app RCE inside a container running as root with the Docker socket mounted turns a single contained web vulnerability into full host compromise in one step — the container boundary was never actually providing isolation in that configuration.

## Study real reports

**HackerOne Hacktivity**, search **"container escape"**, **"docker socket"**: https://hackerone.com/hacktivity

## Interview questions

1. Why is mounting the Docker socket into a container roughly equivalent to giving it host root?
2. Why can a secret 'deleted' in a later image layer still be recoverable?
3. What's the single most impactful runtime flag to avoid, and why?

## Revision questions

- What do image scanners find?
- Which runtime options are dangerous?
