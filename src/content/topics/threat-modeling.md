---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Secure development",
  "title": "Threat modeling",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 112,
  "prerequisites": [
    "software-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "software-architecture"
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
      "title": "MITRE ATT&CK: Enterprise matrix",
      "url": "https://attack.mitre.org/matrices/enterprise/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Threat modeling is asking 'what could go wrong here, and for whom' about a system's design, before a single line of exploit code (or an attacker) ever shows up.

## Definition

A structured process of identifying a system's assets, trust boundaries and potential threats (often via a framework like STRIDE) during design, so mitigations can be built in rather than retrofitted.

## Why it matters

It's the single highest-leverage security activity available before code exists — a threat model catches design-level flaws (missing authentication at a trust boundary, an unencrypted internal channel) that no amount of later code review or scanning will reliably find.

## Core concepts

- **Assets**: what's worth protecting (data, credentials, availability).
- **Trust boundaries**: where data crosses from one trust level to another (client to server, service to service, internal to external).
- **STRIDE**: a common framework — Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.
- **Data flow diagrams**: visualising how data moves through the system to systematically find every trust boundary.
- **Mitigation mapping**: each identified threat gets an explicit mitigation, owner, and acceptance decision if not fixed.

## How it works

1. Draw a data flow diagram of the system or feature.
2. Identify every trust boundary the data crosses.
3. For each boundary, apply STRIDE to brainstorm threats.
4. Rate and prioritise threats by likelihood and impact.
5. Assign a mitigation (or an explicit risk acceptance) to each one.

## Worked example

Take a simple login feature, draw its data flow (browser to API to auth service to database), mark each trust boundary, and apply STRIDE to the API-to-auth-service boundary alone to see how many threats surface from one boundary.

## Attack scenarios

A system diagram with no explicit trust boundary marked between 'internal service' and 'internal service' often hides an assumption that internal traffic is implicitly trusted — exactly the assumption a compromised internal host exploits.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Run threat modeling at design time for any new feature touching a trust boundary, document mitigations explicitly, and revisit the model when the architecture changes materially.

## Revision questions

- What does STRIDE stand for?
- Why is a trust boundary the most important thing to mark on a data flow diagram?
- Why threat-model before writing code rather than after?
