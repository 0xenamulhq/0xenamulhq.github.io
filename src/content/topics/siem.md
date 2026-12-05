---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "SIEM",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 307,
  "prerequisites": [
    "log-collection"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "security-monitoring",
    "log-normalization",
    "event-correlation",
    "kql-and-spl"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe SOC Level 1 path",
      "url": "https://tryhackme.com/path/outline/soclevel1",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A SIEM is the central place where logs from everywhere get collected, correlated and turned into alerts.

## Definition

Security Information and Event Management: a platform that ingests, normalizes, correlates and stores logs, and runs detection rules on top.

## Why it matters

It's the tool at the center of most SOC work; knowing one well (Splunk, Elastic, Sentinel) is a practical, hireable skill.

## Core concepts

- **Ingestion pipeline**.
- **Normalization**.
- **Detection rules/correlation searches**.
- **Dashboards**.
- **Storage/retention tiers**.

## How it works

1. Logs are ingested.
2. Parsers normalize them.
3. Rules run continuously or on search.
4. Alerts and dashboards surface results.

## Worked example

Set up a free SIEM (Elastic/Splunk free tier) in a lab, ingest one log source, and write a single detection rule.

## Attack scenarios

A SIEM misconfigured to drop or not parse a source means that source is effectively invisible.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Monitor the SIEM's own health, regularly validate detections still fire, tier storage by cost vs need.

## Revision questions

- What does a SIEM actually do end to end?
- Why monitor the SIEM's own ingestion health?
