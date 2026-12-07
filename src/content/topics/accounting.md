---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "Accounting",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 414,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Accounting is the receipt-keeping half of AAA (Authentication, Authorization, Accounting): long after a session ends, it's the only record of who did what, and it's frequently the one piece of evidence an incident investigation actually needs.

## Definition

The practice of recording and logging user activity — logins, resource access, actions taken — to create an auditable trail, the third pillar alongside authentication (who are you) and authorization (what can you do).

## Why it matters

Authentication and authorization decide what happens in the moment; accounting is what lets anyone reconstruct that moment afterward — without it, a breach investigation has no record of what a compromised account actually did, and compliance regimes (PCI-DSS, HIPAA, SOC 2) explicitly require it for exactly this reason.

## Core concepts

- **The third 'A' in AAA**: distinct from authentication and authorization, and often the most neglected of the three in system design.
- **Non-repudiation support**: good accounting records make it hard for a user to credibly deny having taken a logged action.
- **What to log**: who, what action, on what resource, when, and from where — logging only some of these fields limits what an investigation can later reconstruct.
- **Log integrity matters as much as log existence**: logs an attacker with sufficient access can edit or delete provide false confidence, not real accountability.
- **Retention policy**: how long accounting records are kept is itself a security and compliance decision, not just a storage-cost one.

## How it works

1. A user authenticates and is granted specific authorization.
2. Every significant action the user takes against a resource is recorded with who/what/when/where.
3. Logs are shipped to a centralized, access-controlled logging system, ideally write-once or append-only.
4. During an investigation or audit, these records reconstruct exactly what happened, by whom, and when.

## Worked example

Pick one sensitive action in a hypothetical application (deleting a record, changing a permission) and write out the exact log fields you'd want captured for it to be genuinely useful six months later during an investigation.

## Attack scenarios

An application logging only 'user logged in' with no record of which specific resources were accessed afterward leaves an incident responder unable to answer the single most important question after a compromised-account report: what did the attacker actually do?

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Log who/what/when/where for every significant action, ship logs to a centralized and access-controlled system, protect log integrity (append-only/write-once where feasible), and define a retention policy that matches compliance and investigative needs.

## Revision questions

- Why is accounting considered a distinct pillar from authentication and authorization?
- What happens to an incident investigation when logs exist but can be edited by the same account being investigated?
- Why does retention policy itself count as a security decision?
