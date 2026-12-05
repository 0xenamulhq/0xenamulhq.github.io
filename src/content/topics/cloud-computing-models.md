---
{
  "domain": "b13-cloud-security",
  "subject": "Cloud foundations",
  "title": "Cloud computing models",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 348,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "iaas-paas-and-saas",
    "shared-responsibility-model",
    "cloud-iam",
    "virtual-networks"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: What is cloud computing",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Cloud computing concepts",
      "url": "https://learn.microsoft.com/azure/",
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

Cloud means renting computing (servers, storage, databases) over the internet instead of owning it. You pay for use and the provider runs the hardware.

## Definition

On-demand delivery of computing resources via public, private, hybrid or multi-cloud deployment models, with elastic scaling and metered billing.

## Why it matters

Most modern targets live in the cloud. Misconfiguration, not hardware, is the dominant risk.

## Core concepts

- **Public, private, hybrid, multi-cloud**.
- **Elasticity and pay-per-use**.
- **Regions and availability zones**.
- **APIs for everything**.
- **Shared responsibility**.

## How it works

1. Customer requests a resource via console/API.
2. Provider provisions it from shared infrastructure.
3. Customer configures identity, network and data controls.
4. Usage is metered and logged.

## Worked example

Create a free-tier account (set a billing alarm first) and list the resources you can create through the console and the CLI.

## Attack scenarios

Everything is API-driven, so a leaked key can create, read or delete resources at machine speed.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Billing alarms, least-privilege identities, logging on from day one, infrastructure as code.

## Revision questions

- Public vs hybrid cloud?
- Why is the API the main attack surface?
