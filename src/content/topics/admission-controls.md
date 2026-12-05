---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Admission controls",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 378,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kubernetes-rbac",
    "pods",
    "ci-cd-security",
    "infrastructure-as-code-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: Admission controllers",
      "url": "https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/",
      "kind": "official"
    },
    {
      "title": "Kubernetes docs: Pod Security Standards",
      "url": "https://kubernetes.io/docs/concepts/security/pod-security-standards/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Admission controllers are gatekeepers: they inspect or reject objects before the cluster accepts them.

## Definition

API-server plugins and webhooks (Pod Security Admission, policy engines) validating or mutating requests.

## Why it matters

They enforce security rules (no privileged pods, trusted registries) at the moment of deployment.

## Core concepts

- **Validating vs mutating**.
- **Pod Security Admission**.
- **Policy engines**.
- **Fail-open vs fail-closed**.
- **Bypass considerations**.

## How it works

1. Request reaches the API server.
2. Authn/Authz succeeds.
3. Admission controllers evaluate.
4. Object is stored or rejected.

## Worked example

Label a namespace with the `restricted` Pod Security level and try to create a privileged pod; observe the rejection.

## Attack scenarios

Without admission control any permitted user can deploy dangerous pods.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enforce Pod Security levels, signed-image policies, fail closed.

## Revision questions

- What does an admission controller do?
- Why fail closed?
