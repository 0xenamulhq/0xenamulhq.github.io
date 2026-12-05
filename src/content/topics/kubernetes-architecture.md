---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Kubernetes architecture",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 371,
  "prerequisites": [
    "docker-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "pods",
    "deployments",
    "kubernetes-services",
    "kubernetes-rbac"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kubectl-get-pods",
    "kubectl-get-nodes",
    "kubectl-describe-pod"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Cluster architecture",
      "url": "https://kubernetes.io/docs/concepts/architecture/",
      "kind": "official"
    },
    {
      "title": "Kubernetes Goat: deliberately vulnerable cluster lab",
      "url": "https://github.com/madhuakula/kubernetes-goat",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Kubernetes runs containers across many machines. A control plane decides what runs where; nodes do the work.

## Definition

Control plane (API server, etcd, scheduler, controllers) and worker nodes (kubelet, container runtime), configured through declarative objects.

## Why it matters

The API server and etcd are the crown jewels; access to them is cluster control.

## Core concepts

- **API server**.
- **etcd**.
- **Scheduler and controllers**.
- **kubelet**.
- **Declarative manifests**.

## How it works

1. User submits a manifest to the API.
2. Controllers reconcile desired state.
3. Scheduler places pods on nodes.
4. kubelet runs containers.

## Worked example

Use a local cluster (kind/minikube) and run `kubectl get nodes` and `kubectl get pods -A` to see system components.

## Attack scenarios

Exposed API servers, anonymous access and open kubelet ports expose whole clusters.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Restrict API access, RBAC, disable anonymous auth, protect etcd, network policies.

## Revision questions

- What does etcd hold?
- Why must the API server be protected?
