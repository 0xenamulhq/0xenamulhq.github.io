---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Engineering practice",
  "title": "Software development lifecycle",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 98,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "secure-software-development",
    "testing",
    "ci-cd",
    "threat-modeling"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP: ASVS",
      "url": "https://owasp.org/www-project-application-security-verification-standard/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The SDLC is the path software takes from idea to production. Security work can be added at every step.

## Definition

Phases: requirements, design, implementation, testing, deployment, maintenance, with models such as waterfall and agile.

## Why it matters

Knowing where security fits ('shift left') makes your reports and recommendations land in the right stage.

## Core concepts

- **Phases**.
- **Agile vs waterfall**.
- **Security gates**.
- **Threat modelling at design**.
- **Maintenance and patching**.

## How it works

1. Gather requirements.
2. Design and threat-model.
3. Build and test.
4. Release, monitor and patch.

## Worked example

Map each web vulnerability class you know to the SDLC phase where it is cheapest to prevent.

## Attack scenarios

Late discovery makes fixes expensive; skipped phases leave design flaws.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Threat modelling, secure coding standards, SAST/DAST in CI, security review before release.

## Revision questions

- What does shift left mean?
- Where does threat modelling belong?
