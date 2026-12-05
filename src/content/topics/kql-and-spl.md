---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "KQL and SPL",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 316,
  "prerequisites": [
    "siem"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "siem",
    "event-correlation",
    "threat-hunting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "KQL (Kusto Query Language) overview",
      "url": "https://learn.microsoft.com/kusto/query/",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK (used as query targets)",
      "url": "https://attack.mitre.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

KQL and SPL are the two most common query languages for searching SIEM data (Microsoft Sentinel and Splunk, respectively).

## Definition

Declarative, pipe-based query languages for filtering, aggregating and correlating log data, each tied to its platform.

## Why it matters

Being comfortable reading and writing basic queries in either is a practical, testable SOC skill.

## Core concepts

- **Tables/indexes**.
- **Filter clauses**.
- **Aggregation (`summarize`/`stats`)**.
- **Joins across tables**.
- **Time-range scoping**.

## How it works

1. Choose the data source/table.
2. Filter with `where`/`search`.
3. Pipe into aggregation (`summarize`/`stats`).
4. Review results or build an alert.

## Worked example

Write the same query in plain English, then in rough KQL and rough SPL: 'count failed logins per user in the last hour, show users over 10.'

## Attack scenarios

Inefficient queries over huge log volumes can time out or miss data during active incidents, when speed matters most.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Learn the pipe-based mental model once; it transfers between query languages.

## Revision questions

- What problem do both KQL and SPL solve?
- Why does query efficiency matter during an incident?
