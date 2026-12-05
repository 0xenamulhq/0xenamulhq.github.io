---
{
  "domain": "b13-cloud-security",
  "subject": "Data protection and operations",
  "title": "Serverless security",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 361,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "iaas-paas-and-saas",
    "cloud-iam",
    "apis",
    "microservices"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "AWS docs: Lambda security",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Serverless runs your code on demand without managing servers. The provider handles the machines; you still own the code and its permissions.

## Definition

Function-as-a-service platforms (Lambda, Azure Functions, Cloud Functions) with event triggers and per-function IAM roles.

## Why it matters

Injection, over-privileged roles and event-source trust issues apply, just in smaller pieces.

## Core concepts

- **Functions and triggers**.
- **Execution role**.
- **Event data as input**.
- **Secrets and environment**.
- **Short-lived execution**.

## How it works

1. Event fires.
2. Function runs with its role.
3. It calls other services.
4. Logs go to the cloud logger.

## Worked example

Write a function that echoes an event field and check what its role allows; reduce the role to the minimum.

## Attack scenarios

Event-injection into the function, and an over-privileged role reachable from a code bug.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Per-function least-privilege roles, validate event input, secrets via managers.

## Revision questions

- Why give each function its own role?
- What counts as untrusted input?
