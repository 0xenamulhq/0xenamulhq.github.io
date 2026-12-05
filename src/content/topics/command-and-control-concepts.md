---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Command and control concepts",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 342,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "network-forensics",
    "indicators-of-compromise",
    "persistence"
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

Command and control is how an attacker remotely directs code already running inside a compromised environment.

## Definition

The channel (HTTP(S), DNS, custom protocols) and pattern (beaconing, jitter, domain fronting) malware uses to receive instructions and exfiltrate data from compromised hosts.

## Why it matters

Spotting and blocking C2 communication is often the fastest way to stop an active intrusion, even before full eradication.

## Core concepts

- **Beaconing intervals and jitter**.
- **Protocols used (HTTP/DNS/custom)**.
- **Domain fronting/CDN abuse**.
- **Fallback channels**.
- **Exfiltration over C2**.

## How it works

1. Malware establishes an outbound channel to an attacker server.
2. It beacons periodically for instructions.
3. Commands and exfiltrated data move over the same channel.
4. Defenders detect the pattern in network/DNS logs.

## Worked example

Describe, in your own words, why regular-interval beaconing with small jitter is detectable even when the payload itself is encrypted.

## Attack scenarios

DNS-based C2 can tunnel data through queries that look superficially like normal DNS traffic.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Monitor for beaconing patterns and rare/newly-seen domains, block known C2 infrastructure, inspect DNS query patterns.

## Revision questions

- Why is beaconing detectable even when encrypted?
- What's domain fronting used to evade?
