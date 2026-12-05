---
{
  "domain": "b13-cloud-security",
  "subject": "Provider security",
  "title": "Cloud logging",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 358,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "aws-security",
    "azure-security",
    "google-cloud-security",
    "security-monitoring"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: CloudTrail",
      "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Azure Monitor activity log",
      "url": "https://learn.microsoft.com/azure/azure-monitor/essentials/activity-log",
      "kind": "official"
    },
    {
      "title": "Google Cloud docs: Cloud Audit Logs",
      "url": "https://cloud.google.com/logging/docs/audit",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Cloud logs record every API call: who did what, when and from where. They are the black box recorder.

## Definition

Control-plane and data-plane logging (CloudTrail, Azure Activity Log, GCP Audit Logs) plus network flow and service logs.

## Why it matters

Without logs you cannot detect or investigate; attackers often try to disable them.

## Core concepts

- **Management events vs data events**.
- **Centralisation**.
- **Immutability and retention**.
- **Alerting**.
- **Log integrity**.

## How it works

1. API call is made.
2. Provider records an event.
3. Event is delivered to storage/SIEM.
4. Detections run on it.

## Worked example

Enable CloudTrail in a lab account and find your own `ListBuckets` call in the log.

## Attack scenarios

Attackers disable or delete trails to hide actions.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Multi-region trails, log integrity validation, off-account storage, alerts on logging changes.

## Revision questions

- What do management events record?
- Why store logs in another account?
