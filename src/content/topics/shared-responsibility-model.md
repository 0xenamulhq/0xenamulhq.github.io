---
{
  "domain": "b13-cloud-security",
  "subject": "Cloud foundations",
  "title": "Shared responsibility model",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 350,
  "prerequisites": [
    "iaas-paas-and-saas"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-computing-models",
    "iaas-paas-and-saas",
    "cloud-iam"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: Security in the cloud",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-and-compliance.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Shared responsibility",
      "url": "https://learn.microsoft.com/azure/security/fundamentals/shared-responsibility",
      "kind": "official"
    },
    {
      "title": "Google Cloud docs: Shared responsibility",
      "url": "https://cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The provider secures the cloud; you secure what you put in it. Most breaches happen on the customer side of that line.

## Definition

A division of security duties: the provider is responsible for the underlying infrastructure, the customer for configuration, identity, data and applications, varying by service model.

## Why it matters

Reports must name the owner of each finding; assuming 'the cloud is secure' is the root of countless exposures.

## Core concepts

- **Provider: hardware, hypervisor, physical**.
- **Customer: identity, data, config**.
- **Varies by service model**.
- **Compliance responsibilities**.
- **Shared controls**.

## How it works

1. Identify the service used.
2. Look up the provider's responsibility matrix.
3. Assign customer controls.
4. Audit them.

## Worked example

Write a one-page matrix for an S3 bucket plus an EC2 instance: provider vs you.

## Attack scenarios

A public storage bucket is the customer's mistake, not the provider's.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Customer-side baselines, automated misconfiguration scanning, clear ownership.

## Revision questions

- Who secures the hypervisor?
- Who is responsible for a public bucket?
