---
{
  "domain": "b13-cloud-security",
  "subject": "Data protection and operations",
  "title": "Cloud penetration testing",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 362,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-iam",
    "aws-security",
    "scope-and-authorization",
    "rules-of-engagement"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "aws-sts-get-caller-identity"
  ],
  "tools": [],
  "references": [
    {
      "title": "CloudGoat: deliberately vulnerable AWS lab (run in your own account)",
      "url": "https://github.com/RhinoSecurityLabs/cloudgoat",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Cloud pentesting",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "Cloud provider penetration testing policies (AWS)",
      "url": "https://docs.aws.amazon.com/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Cloud pentesting is testing cloud configuration and identity rather than just servers. You must follow the provider's policies and stay in scope.

## Definition

Assessment of cloud accounts and workloads: IAM review, exposed services, storage permissions, metadata services, secrets and logging, within provider rules.

## Why it matters

This is the growth area of the field and combines web testing with IAM reasoning (the same chaining mindset).

## Core concepts

- **Scope and provider policy**.
- **Identity first**.
- **Metadata service exposure**.
- **Storage and secrets**.
- **Safe validation**.

## How it works

1. Confirm scope and provider rules.
2. Establish the identity you have.
3. Enumerate permissions and exposure.
4. Prove impact minimally and report.

## Worked example

Deploy CloudGoat scenarios in your own account, solve one, then write the finding with the IAM fix.

## Attack scenarios

SSRF to instance metadata to cloud credentials is a classic chain that ties web bugs to cloud impact.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

IMDSv2, least-privilege roles, egress restrictions, monitoring.

## Revision questions

- Why check provider policy before testing?
- Describe the SSRF-to-cloud chain.
