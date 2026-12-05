---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Kubernetes",
  "title": "Kubernetes RBAC",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 376,
  "prerequisites": [
    "rbac"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "kubernetes-architecture",
    "kubernetes-secrets",
    "pods",
    "cloud-iam"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "kubectl-get-roles"
  ],
  "tools": [],
  "references": [
    {
      "title": "Kubernetes docs: RBAC authorization",
      "url": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/",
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

RBAC decides which users and service accounts may do what in a cluster, like IAM for Kubernetes.

## Definition

Roles and ClusterRoles define verbs on resources; bindings attach them to subjects, scoped to a namespace or the cluster.

## Why it matters

Over-broad bindings (cluster-admin, wildcard verbs) are the Kubernetes equivalent of IAM wildcard policies.

## Core concepts

- **Role vs ClusterRole**.
- **RoleBinding/ClusterRoleBinding**.
- **Verbs and resources**.
- **Service accounts**.
- **Escalation verbs**.

## How it works

1. Subject authenticates.
2. API server evaluates RBAC.
3. Matching rule allows the verb.
4. Denied otherwise.

## Worked example

`kubectl get clusterrolebindings` in a lab; flag any binding to `cluster-admin` for a service account.

## Attack scenarios

Permission to create pods or read secrets can lead to cluster takeover.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least privilege, avoid wildcards, review bindings, audit logging.

## Revision questions

- Role vs ClusterRole?
- Which permissions can escalate?
