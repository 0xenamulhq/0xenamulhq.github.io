---
{
  "domain": "b13-cloud-security",
  "subject": "Cloud foundations",
  "title": "IaaS, PaaS and SaaS",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 349,
  "prerequisites": [
    "cloud-computing-models"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-computing-models",
    "shared-responsibility-model",
    "serverless-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: Types of cloud computing",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Shared responsibility in the cloud",
      "url": "https://learn.microsoft.com/azure/security/fundamentals/shared-responsibility",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Three levels of 'how much do I manage': IaaS gives you virtual machines, PaaS gives you a platform to run code, SaaS gives you a finished app.

## Definition

IaaS (infrastructure), PaaS (platform) and SaaS (software) as service models, each shifting more management to the provider.

## Why it matters

The model decides what you must secure yourself: OS patching (IaaS), app code and data (PaaS), identity and configuration (SaaS).

## Core concepts

- **IaaS**: VMs, networks, disks.
- **PaaS**: managed runtimes and databases.
- **SaaS**: hosted applications.
- **FaaS/serverless**.
- **Responsibility moves up as you go**.

## How it works

1. Pick a service model.
2. List what the provider secures.
3. List what you still own.
4. Cover your part with controls.

## Worked example

For one workload (a web app and its database) write who patches the OS, the runtime and the app in each model.

## Attack scenarios

Attackers go after the layer you still own, usually configuration and identity.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Document ownership per layer, patch your layer, review SaaS settings.

## Revision questions

- Which layer do you own in SaaS?
- Why does IaaS need OS patching?
