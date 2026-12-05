---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "Log normalization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 301,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Different devices log in different formats. Normalization puts them into one common shape so they can be searched together.

## Definition

Parsing raw logs (syslog, Windows events, JSON, CEF) into a common schema with consistent field names.

## Why it matters

Without a common schema, correlating 'this IP' across firewall and Windows logs requires manual field mapping every time.

## Core concepts

- **Common schema (e.g. ECS)**.
- **Parsers per source type**.
- **Field mapping**.
- **Enrichment (geo-IP, asset info)**.
- **Parsing failures**.

## How it works

1. Raw log arrives.
2. Parser matches its format.
3. Fields map to the schema.
4. Enrichment adds context.

## Worked example

Take a raw Windows Security log event and a raw firewall log line and map both to a common 'source_ip', 'user', 'action' schema by hand.

## Attack scenarios

Unparsed or misparsed logs become unsearchable, so attacker activity in them is effectively invisible.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Test parsers against real samples, monitor for parsing failures, maintain the schema.

## Revision questions

- Why normalize before correlating?
- What breaks when a parser fails silently?
