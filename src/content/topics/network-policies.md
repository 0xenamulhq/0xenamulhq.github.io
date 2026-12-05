---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Network policies",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 377,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kubernetes-services",
    "virtual-networks",
    "pods",
    "container-isolation"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Network policies",
      "url": "https://kubernetes.io/docs/concepts/services-networking/network-policies/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

By default every pod can talk to every other pod. Network policies are the firewall rules that stop that.

## Definition

Namespaced objects selecting pods and defining allowed ingress/egress, enforced by a CNI plugin that supports them.

## Why it matters

Flat pod networks let one compromised pod reach databases and the metadata service.

## Core concepts

- **Default allow**.
- **Ingress/egress rules**.
- **Pod and namespace selectors**.
- **Default-deny policy**.
- **CNI support**.

## How it works

1. Policy selects pods.
2. Only listed traffic is allowed.
3. CNI enforces it.
4. Unlisted flows are dropped.

## Worked example

Apply a default-deny policy in a lab namespace and then allow only the web pod to reach the database.

## Attack scenarios

Lateral movement between pods and calls to cloud metadata endpoints.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Default deny, allow by label, egress restrictions.

## Revision questions

- What is the default pod networking behaviour?
- How do you apply default deny?
