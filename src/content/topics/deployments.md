---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Deployments",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 373,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "pods",
    "kubernetes-services",
    "kubernetes-architecture",
    "ci-cd-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kubectl-get-deployments"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Deployments",
      "url": "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A deployment says 'keep three copies of this app running' and handles updates and restarts.

## Definition

A controller managing replica sets and rolling updates of identical pods.

## Why it matters

Manifests encode security settings; reviewing them is a primary audit step.

## Core concepts

- **Replicas**.
- **Rolling updates**.
- **Templates**.
- **Image tags**.
- **Labels and selectors**.

## How it works

1. Deployment declares a template.
2. Replica set creates pods.
3. Updates roll gradually.
4. Failed pods are replaced.

## Worked example

`kubectl get deployments -A -o yaml` in a lab and look for `latest` tags and missing security contexts.

## Attack scenarios

Mutable image tags and weak templates propagate to every replica.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Pin image digests, enforce policies at admission, review manifests in CI.

## Revision questions

- Why avoid the `latest` tag?
- What does a replica set do?
