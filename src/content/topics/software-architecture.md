---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "Software architecture",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 102,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "client-server-architecture",
    "mvc",
    "microservices",
    "threat-modeling"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "MITRE: CWE architecture weaknesses",
      "url": "https://cwe.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Architecture is the high-level shape of a system: its components, how they talk and where trust boundaries lie.

## Definition

The structure of software components, data flows and deployment, including patterns (layered, client-server, MVC, microservices).

## Why it matters

Design flaws (missing trust boundaries, central secrets, flat internal networks) cannot be patched with a one-line fix and are what threat modelling targets.

## Core concepts

- **Components and connectors**.
- **Trust boundaries**.
- **Data flow**.
- **Patterns**.
- **Failure modes**.

## How it works

1. Identify components.
2. Draw data flows.
3. Mark trust boundaries.
4. Analyse each crossing.

## Worked example

Draw the architecture of a lab app (browser, web server, database, cache) and mark every trust boundary.

## Attack scenarios

Boundary crossings are where injection and authorisation bugs live.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Threat modelling, defence in depth, least privilege between components.

## Revision questions

- What is a trust boundary?
- Why map data flows?
