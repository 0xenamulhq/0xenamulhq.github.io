---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Pods",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 372,
  "prerequisites": [
    "kubernetes-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kubernetes-architecture",
    "deployments",
    "container-isolation",
    "kubernetes-rbac"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kubectl-get-pods",
    "kubectl-describe-pod",
    "kubectl-exec",
    "kubectl-logs"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Pods",
      "url": "https://kubernetes.io/docs/concepts/workloads/pods/",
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

A pod is the smallest deployable unit: one or more containers sharing network and storage.

## Definition

A group of co-scheduled containers with shared network namespace, volumes and security context.

## Why it matters

Pod security settings (privileged, host paths, service-account tokens) determine blast radius.

## Core concepts

- **Containers in a pod**.
- **Security context**.
- **Service account token**.
- **Volumes**.
- **Lifecycle**.

## How it works

1. Pod spec is applied.
2. Scheduler picks a node.
3. kubelet starts containers.
4. Probes monitor health.

## Worked example

`kubectl describe pod <name>` in a lab and review `securityContext`, mounts and the service account.

## Attack scenarios

Privileged pods, host mounts and automounted tokens enable escape or lateral movement.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Pod Security standards, non-root, no privilege escalation, disable automount of tokens.

## Revision questions

- What is in a pod's security context?
- Why disable token automount?
