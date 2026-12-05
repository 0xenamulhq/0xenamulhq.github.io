---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Google Cloud security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 353,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-iam",
    "virtual-networks",
    "cloud-logging",
    "secrets-management"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "gcloud-auth-list",
    "gcloud-projects-list"
  ],
  "tools": [],
  "references": [
    {
      "title": "Google Cloud docs: Security overview",
      "url": "https://cloud.google.com/docs/security",
      "kind": "official"
    },
    {
      "title": "HackTricks: Cloud pentesting",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Google Cloud organises resources into projects and uses IAM bindings and service accounts for access.

## Definition

GCP security covers IAM roles and bindings, service accounts, VPC firewall rules, Cloud Storage permissions, Cloud Audit Logs and Secret Manager.

## Why it matters

Service-account key sprawl and default roles are common GCP findings.

## Core concepts

- **Organisation, folders, projects**.
- **IAM roles and bindings**.
- **Service accounts and keys**.
- **VPC firewall**.
- **Audit logs**.

## How it works

1. Authenticate.
2. List projects and IAM bindings.
3. Review service accounts and keys.
4. Check public exposure and logging.

## Worked example

Run `gcloud auth list` and `gcloud projects list` and review IAM policy for one lab project.

## Attack scenarios

Downloaded service-account keys and over-broad roles (Editor/Owner) give wide access.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege custom roles, no downloaded keys, workload identity, audit logging.

## Revision questions

- Why avoid service-account keys?
- What is a project?
