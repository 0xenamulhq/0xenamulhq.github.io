---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Cloud IAM",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 354,
  "prerequisites": [
    "authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "aws-security",
    "azure-security",
    "google-cloud-security",
    "privileged-accounts",
    "secrets-management"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "aws-iam-list-users",
    "aws-sts-get-caller-identity"
  ],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: IAM best practices",
      "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
      "kind": "official"
    },
    {
      "title": "CloudGoat: deliberately vulnerable AWS lab (run in your own account)",
      "url": "https://github.com/RhinoSecurityLabs/cloudgoat",
      "kind": "tutorial"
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

Identity and Access Management decides who (or what) can do what in the cloud. It is the new perimeter.

## Definition

Policies, roles, groups and credentials that authenticate principals and authorise actions on cloud resources, with temporary credentials and trust relationships.

## Why it matters

In the cloud, most serious breaches are IAM mistakes: wildcard permissions, role chaining and leaked keys. This is the cloud equivalent of AD attack paths.

## Core concepts

- **Principals, policies, actions, resources**.
- **Roles and trust policies**.
- **Temporary credentials**.
- **Privilege escalation via permissions**.
- **Least privilege and conditions**.

## How it works

1. Principal authenticates.
2. Request is evaluated against policies.
3. Explicit deny beats allow.
4. Action is allowed or denied and logged.

## Worked example

On CloudGoat (your own account) read an IAM policy that allows `iam:PassRole` and think through what it could let a user do; then fix it.

## Attack scenarios

A permission like the ability to attach policies or pass roles can escalate a low-privilege identity to admin.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least privilege, permission boundaries, MFA, short-lived credentials, access analysis tools.

## Revision questions

- Why can some IAM permissions equal admin?
- Role vs user?
