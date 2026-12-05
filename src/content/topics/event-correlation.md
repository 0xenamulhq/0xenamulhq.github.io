---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Event correlation",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 302,
  "prerequisites": [
    "log-normalization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "log-normalization",
    "siem",
    "detection-engineering",
    "false-positives"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Correlation links separate, individually harmless-looking events into one meaningful story.

## Definition

Rules or analytics that combine events across time, sources or entities to detect patterns a single log line wouldn't reveal.

## Why it matters

A single failed login means nothing; a hundred failed logins followed by one success, from one IP, across accounts, means a lot.

## Core concepts

- **Time windows**.
- **Multi-source joins**.
- **Entity-based correlation (user, host, IP)**.
- **Sequence detection**.
- **Threshold rules**.

## How it works

1. Multiple events arrive.
2. Rule groups them by entity/time.
3. Pattern match fires an alert.
4. Context is attached for the analyst.

## Worked example

Write a correlation rule in words: 'more than 10 failed logins for one account within 5 minutes, followed by a success.'

## Attack scenarios

Attackers deliberately spread actions out or across sources to evade single-event rules.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Multi-source correlation, sensible time windows, entity-centric views (UEBA).

## Revision questions

- Why correlate across sources?
- Give an example of a sequence-based detection.
