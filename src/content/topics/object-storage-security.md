---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Object storage security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 357,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "aws-security",
    "cloud-iam",
    "cloud-encryption",
    "cloud-logging"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "aws-s3-ls"
  ],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: S3 security best practices",
      "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html",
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

Object storage (like S3 buckets) holds files in the cloud. A wrongly shared bucket is a data leak waiting to be found.

## Definition

Bucket and object access controlled by policies, ACLs and public-access settings, plus encryption, versioning and logging.

## Why it matters

Public or over-shared buckets have caused many large breaches and are a staple of bounty and recon work.

## Core concepts

- **Bucket policies and ACLs**.
- **Block public access**.
- **Pre-signed URLs**.
- **Encryption**.
- **Versioning and logging**.

## How it works

1. Owner creates a bucket.
2. Policies define access.
3. Clients authenticate or use signed URLs.
4. Access is logged.

## Worked example

In your own account create a private bucket, enable Block Public Access and list the policy; try to read it unauthenticated to confirm it fails.

## Attack scenarios

Public listing/read, writable buckets and leaked pre-signed URLs expose or modify data.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Block public access by default, least-privilege policies, encryption, access logs, scanning.

## Revision questions

- What is a pre-signed URL?
- How do you stop accidental public buckets?
