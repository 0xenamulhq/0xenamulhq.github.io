---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "AWS security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 351,
  "prerequisites": [
    "shared-responsibility-model"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-iam",
    "object-storage-security",
    "security-groups",
    "cloud-logging",
    "cloud-penetration-testing"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "aws-sts-get-caller-identity",
    "aws-configure-list",
    "aws-iam-list-users",
    "aws-s3-ls",
    "aws-ec2-describe-instances"
  ],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: Security documentation",
      "url": "https://docs.aws.amazon.com/security/",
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

AWS is the largest cloud. Its security centres on IAM identities, network controls, logging and encryption.

## Definition

Core AWS security services and concepts: IAM, VPC/security groups, S3 policies, KMS, CloudTrail, GuardDuty and Config.

## Why it matters

A large share of real cloud bounties and assessments involve AWS; knowing the first checks makes you effective.

## Core concepts

- **IAM users, roles, policies**.
- **STS temporary credentials**.
- **S3 bucket policies/ACLs**.
- **CloudTrail logging**.
- **Security groups and VPC**.

## How it works

1. Confirm identity (`aws sts get-caller-identity`).
2. Enumerate permitted resources.
3. Review policies and network exposure.
4. Check logging and encryption.

## Worked example

In your own account, run `aws sts get-caller-identity`, then `aws s3 ls` and `aws iam list-users` with a read-only role and review what you can see.

## Attack scenarios

Over-permissive roles, public buckets, instance metadata credentials and long-lived access keys are the usual paths.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege IAM, MFA, no long-lived keys, IMDSv2, CloudTrail everywhere, GuardDuty.

## Revision questions

- What does `get-caller-identity` tell you?
- Why prefer roles over access keys?
