---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Azure security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 352,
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
    "az-account-show",
    "az-vm-list"
  ],
  "tools": [],
  "references": [
    {
      "title": "Microsoft Learn: Azure security documentation",
      "url": "https://learn.microsoft.com/azure/security/",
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

Azure is Microsoft's cloud, tightly tied to Entra ID (formerly Azure AD) for identity.

## Definition

Azure security covers Entra ID, RBAC roles, network security groups, Key Vault, Defender for Cloud and activity logs.

## Why it matters

Enterprises that run AD often run Azure, so hybrid identity is a major attack and defence area.

## Core concepts

- **Entra ID tenants and roles**.
- **Azure RBAC scopes**.
- **NSGs**.
- **Key Vault**.
- **Activity logs**.

## How it works

1. Sign in and select a subscription.
2. List resources and role assignments.
3. Review network and storage exposure.
4. Check logging and policies.

## Worked example

With a free account run `az account show` and `az vm list -o table` and review role assignments in the portal.

## Attack scenarios

Over-privileged service principals, exposed storage accounts and weak conditional access.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege RBAC, conditional access and MFA, Defender for Cloud, Key Vault for secrets.

## Revision questions

- What is Entra ID?
- What does RBAC scope mean?
