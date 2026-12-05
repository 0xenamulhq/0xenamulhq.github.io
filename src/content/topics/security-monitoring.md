---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Security monitoring",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 299,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "soc-architecture",
    "log-collection",
    "event-correlation",
    "siem"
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
      "title": "SANS: Continuous monitoring",
      "url": "https://www.sans.org/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Security monitoring is the ongoing watch over systems and networks to catch malicious activity as it happens.

## Definition

Continuous collection and review of logs, network traffic and endpoint telemetry against detection rules and baselines.

## Why it matters

It is the difference between finding a breach in minutes versus months.

## Core concepts

- **Telemetry sources**.
- **Baselines and anomalies**.
- **Real-time vs batch**.
- **Coverage gaps**.
- **Alert tuning**.

## How it works

1. Telemetry streams in continuously.
2. Rules and baselines flag anomalies.
3. Analysts review alerts.
4. Gaps are identified and closed.

## Worked example

List the telemetry sources available on your own machine (auth logs, process logs, network) and note which ones you don't currently collect.

## Attack scenarios

Unmonitored assets ('shadow IT') are where attackers live longest.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Full asset inventory feeding monitoring, baseline normal behaviour, regular gap reviews.

## Revision questions

- What is a monitoring gap?
- Why are baselines useful?
