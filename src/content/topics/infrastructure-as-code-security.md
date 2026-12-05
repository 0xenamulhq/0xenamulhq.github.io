---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "Infrastructure as Code security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 383,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ci-cd-security",
    "cloud-iam",
    "kubernetes-rbac",
    "admission-controls"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "checkov"
  ],
  "tools": [],
  "references": [
    {
      "title": "Checkov",
      "url": "https://github.com/bridgecrewio/checkov",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Infrastructure as code (Terraform, CloudFormation, Kubernetes manifests) lets you scan your cloud setup before it exists.

## Definition

Security review and automated scanning of IaC templates for insecure defaults (open ports, public buckets, wildcard IAM).

## Why it matters

Misconfigurations caught in a pull request never reach production.

## Core concepts

- **Declarative templates**.
- **Policy as code**.
- **Scanning in CI**.
- **Drift detection**.
- **State file secrets**.

## How it works

1. Author writes IaC.
2. Scanner checks it.
3. Review approves.
4. Pipeline applies it.

## Worked example

Run `checkov -d .` on a Terraform sample and fix one finding such as an open security group.

## Attack scenarios

Insecure templates replicate misconfiguration at scale; state files can contain secrets.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Scan IaC in CI, protect state, enforce policies at admission.

## Revision questions

- Why scan IaC before deployment?
- What secret risk do state files carry?
