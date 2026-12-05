---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Kubernetes Secrets",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 375,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "secrets-management",
    "kubernetes-rbac",
    "pods",
    "cloud-encryption"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kubectl-get-secrets"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Secrets",
      "url": "https://kubernetes.io/docs/concepts/configuration/secret/",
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

Kubernetes Secrets hold passwords and tokens for pods, but by default they are only base64-encoded, not encrypted.

## Definition

API objects for sensitive data mounted as files or environment variables, optionally encrypted at rest.

## Why it matters

Anyone allowed to read secrets via RBAC or etcd can read the values.

## Core concepts

- **Base64 is not encryption**.
- **Encryption at rest**.
- **RBAC on secrets**.
- **Mounting vs env**.
- **External secret stores**.

## How it works

1. Secret object is created.
2. Pod references it.
3. kubelet mounts it.
4. Access is governed by RBAC.

## Worked example

`kubectl get secret <name> -o yaml` in a lab and decode the base64 yourself to see why RBAC on secrets matters.

## Attack scenarios

Broad `get secrets` permissions or etcd access reveals credentials cluster-wide.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Encrypt etcd, tight RBAC, external secret managers, avoid env vars.

## Revision questions

- Is base64 encryption?
- Who should read secrets?
