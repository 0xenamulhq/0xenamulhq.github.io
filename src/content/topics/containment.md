---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Incident response",
  "title": "Containment",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 321,
  "prerequisites": [
    "analysis-incident-response"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "analysis-incident-response",
    "eradication",
    "edr-and-xdr",
    "cloud-incident-response"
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

Containment stops the bleeding: isolate what's compromised without destroying evidence or tipping off the attacker prematurely.

## Definition

Short-term and long-term actions (network isolation, account disablement, credential revocation) to stop an incident from spreading while preserving evidence.

## Why it matters

Containing too slowly lets an attacker spread further; containing too visibly can trigger destructive behaviour.

## Core concepts

- **Short-term vs long-term containment**.
- **Isolation without alerting the attacker**.
- **Evidence preservation during containment**.
- **Credential revocation**.
- **Documenting actions taken**.

## How it works

1. Scope from analysis decides what to contain.
2. Isolation/revocation actions are taken.
3. Evidence is preserved before/during the action.
4. Longer-term containment is planned if needed.

## Worked example

Write the containment steps for a compromised single workstation vs a compromised domain admin account — note what differs.

## Attack scenarios

Containing a domain admin account wrong (e.g. a visible force logoff) can trigger an attacker's destructive 'scorched earth' response.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Quiet isolation methods where possible, revoke credentials and sessions, preserve volatile evidence first.

## Revision questions

- Why might loud containment backfire?
- What's the difference between short-term and long-term containment?
