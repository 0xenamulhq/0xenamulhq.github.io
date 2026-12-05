---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Indicators of compromise",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 346,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "threat-hunting",
    "command-and-control-concepts",
    "malware-classification"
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
      "title": "HackTricks: forensics",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

An indicator of compromise is a specific, observable artifact (hash, IP, domain, registry key) that signals a system was compromised.

## Definition

Concrete artifacts (file hashes, IPs, domains, mutexes, registry keys) associated with known malicious activity, used to detect or confirm compromise elsewhere.

## Why it matters

IOCs let one analyst's finding instantly become a detection rule across an entire environment, which is why sharing them matters.

## Core concepts

- **Atomic IOCs (hash, IP, domain)**.
- **Behavioural IOCs (patterns)**.
- **IOC sharing formats**.
- **IOC lifespan/decay**.
- **Pivoting from one IOC to more**.

## How it works

1. An incident or analysis surfaces an IOC.
2. It's converted into a detection rule (SIEM/EDR/firewall).
3. The environment is scanned/monitored for matches.
4. Matches confirm compromise elsewhere.

## Worked example

From a hypothetical finding (a malicious domain), list three ways you'd pivot to find more related IOCs (passive DNS, certificate reuse, hosting provider).

## Attack scenarios

Atomic IOCs like IPs and domains decay fast as attackers rotate infrastructure; behavioural IOCs last longer.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer behavioural IOCs for durable detection, treat atomic IOCs as short-lived and refresh them continuously.

## Revision questions

- Why do atomic IOCs decay quickly?
- Name two behavioural IOC examples.
