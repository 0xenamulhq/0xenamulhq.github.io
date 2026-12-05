---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "Security playbooks",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 311,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "alert-triage",
    "incident-response-overview",
    "soc-architecture"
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
      "title": "NIST SP 800-61",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A playbook is a written, step-by-step response for a specific alert or incident type, so responders don't improvise under pressure.

## Definition

Documented, repeatable procedures mapping a trigger (alert type) to investigation steps, decision points and response actions.

## Why it matters

Consistent, fast response under stress depends on playbooks existing and being kept current.

## Core concepts

- **Trigger condition**.
- **Investigation checklist**.
- **Decision points**.
- **Response actions**.
- **Review and update cadence**.

## How it works

1. Alert matches a playbook's trigger.
2. Analyst follows the checklist.
3. Decision points route to escalation or closure.
4. Playbook is updated from lessons learned.

## Worked example

Write a one-page playbook for 'phishing email reported by a user': steps from triage to closure.

## Attack scenarios

Without a playbook, response quality varies wildly by who's on shift.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Keep playbooks current, test them (tabletop exercises), version control them.

## Revision questions

- Why do playbooks reduce response time?
- What should trigger a playbook update?
