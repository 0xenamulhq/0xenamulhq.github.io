---
{
  "domain": "b13-cloud-security",
  "subject": "Data protection and operations",
  "title": "Cloud incident response",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 363,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-logging",
    "incident-response-overview",
    "cloud-iam",
    "containment"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: Security incident response guide",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/welcome.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

When a cloud account is compromised, you contain it with identity and network actions, then investigate with logs.

## Definition

IR for cloud: detect via logs and alerts, revoke credentials, isolate resources, preserve evidence (snapshots, logs) and rebuild from code.

## Why it matters

Cloud IR differs from on-prem: rapid API-driven changes, ephemeral resources and shared responsibility.

## Core concepts

- **Detection sources**.
- **Credential revocation**.
- **Isolation (security groups, snapshots)**.
- **Evidence preservation**.
- **Rebuild and rotate**.

## How it works

1. Detect suspicious API activity.
2. Contain by revoking access and isolating.
3. Preserve logs and snapshots.
4. Eradicate and recover from clean code.

## Worked example

Tabletop: a leaked access key appears in a public repository; list your first five actions in order.

## Attack scenarios

Attackers use stolen keys to create resources, exfiltrate data and cover tracks.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prepared playbooks, alerting on anomalous API use, break-glass accounts, tested rebuilds.

## Revision questions

- What is the first step for a leaked key?
- Why preserve snapshots?
