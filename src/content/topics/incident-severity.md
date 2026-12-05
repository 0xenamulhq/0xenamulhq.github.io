---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Incident severity",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 305,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "alert-triage",
    "incident-response-overview",
    "analysis-incident-response"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK",
      "url": "https://attack.mitre.org/",
      "kind": "official"
    },
    {
      "title": "NIST SP 800-61 Computer Security Incident Handling Guide",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Severity decides how urgently and how widely an incident gets handled.

## Definition

A rating (e.g. low/medium/high/critical) based on scope, data sensitivity and business impact, driving response SLAs.

## Why it matters

Reports and SOC escalation both depend on a consistent severity scale everyone agrees on.

## Core concepts

- **Scope (how many systems/users)**.
- **Data sensitivity**.
- **Business impact**.
- **SLA per severity**.
- **Reassessment as facts change**.

## How it works

1. Initial facts are gathered.
2. Severity is assigned against a rubric.
3. Response follows that severity's SLA.
4. Severity is reassessed as more is learned.

## Worked example

Write a one-page severity rubric (low/medium/high/critical) for your own portfolio's app, with one example incident per level.

## Attack scenarios

Under-rating a severity delays the response an incident actually needs, while over-rating it wastes scarce responder time on minor issues.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

A written rubric, regular reassessment as facts change, clear SLA ownership per severity level.

## Revision questions

- Why reassess severity as facts change?
- What factors go into severity?
