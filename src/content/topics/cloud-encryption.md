---
{
  "domain": "b13-cloud-security",
  "subject": "Data protection and operations",
  "title": "Cloud encryption",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 359,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "secrets-management",
    "object-storage-security",
    "cloud-iam"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: KMS concepts",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Encryption overview",
      "url": "https://learn.microsoft.com/azure/security/fundamentals/encryption-overview",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Encryption protects data stored in the cloud and in transit. Key management decides who can unlock it.

## Definition

Encryption at rest and in transit, with provider-managed or customer-managed keys in a key management service, plus envelope encryption.

## Why it matters

Encryption is only as good as key access control; a role that can decrypt can read the data.

## Core concepts

- **At rest and in transit**.
- **KMS and key policies**.
- **Envelope encryption**.
- **Customer-managed keys**.
- **Rotation**.

## How it works

1. Data is encrypted with a data key.
2. Data key is encrypted by a master key.
3. Key policy restricts use.
4. Access to decrypt is logged.

## Worked example

Enable default encryption on a lab bucket with a customer-managed key and read the key policy.

## Attack scenarios

Over-broad key permissions defeat encryption; unencrypted snapshots leak data.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Encrypt by default, tight key policies, rotation, audit key use.

## Revision questions

- What is envelope encryption?
- Why are key policies important?
