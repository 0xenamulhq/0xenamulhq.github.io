---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Kubernetes Services",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 374,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "pods",
    "deployments",
    "network-policies",
    "kubernetes-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kubectl-get-services"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Service",
      "url": "https://kubernetes.io/docs/concepts/services-networking/service/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A Service gives a set of pods a stable address, inside or outside the cluster.

## Definition

Abstractions (ClusterIP, NodePort, LoadBalancer, Ingress) exposing pods to traffic with selectors.

## Why it matters

A mistaken NodePort or LoadBalancer exposes internal apps publicly.

## Core concepts

- **ClusterIP, NodePort, LoadBalancer**.
- **Ingress**.
- **Selectors**.
- **DNS names**.
- **External exposure**.

## How it works

1. Service selects pods by label.
2. Traffic is load-balanced.
3. Type decides exposure.
4. Ingress adds HTTP routing.

## Worked example

`kubectl get svc -A` and note any NodePort/LoadBalancer types; ask whether each should be public.

## Attack scenarios

Unintended public exposure of dashboards and databases.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Default to ClusterIP, restrict exposure, use ingress with authentication.

## Revision questions

- ClusterIP vs LoadBalancer?
- How can a service expose internal apps by mistake?
