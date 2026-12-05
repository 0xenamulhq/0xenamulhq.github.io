---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Incident response",
  "title": "Analysis (incident response)",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 320,
  "prerequisites": [
    "detection-incident-response"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "preparation-incident-response",
    "event-correlation",
    "incident-severity"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-61",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Analysis is confirming an incident is real and scoping exactly what it touched.

## Definition

Investigating alerts and evidence to confirm malicious activity, determine the attack's scope, timeline and root cause.

## Why it matters

Containment decisions depend entirely on getting scope right here; acting too early or too late both cause damage.

## Core concepts

- **Confirming true positive**.
- **Timeline reconstruction**.
- **Scope (hosts, accounts, data)**.
- **Root cause**.
- **Evidence preservation**.

## How it works

1. Alert or report triggers analysis.
2. Evidence is gathered across sources.
3. Timeline and scope are reconstructed.
4. Findings hand off to containment.

## Worked example

Given a sample set of log entries (logins, process execution, file access), reconstruct a plausible timeline and scope statement.

## Attack scenarios

Underestimating scope leaves compromised accounts or hosts active after 'containment.'

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Preserve evidence before acting, cross-check scope across multiple sources, document the timeline.

## Revision questions

- Why reconstruct a timeline?
- What happens if scope is underestimated?
