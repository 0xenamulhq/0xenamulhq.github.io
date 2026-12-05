---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "Object-level authorization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 197,
  "prerequisites": [
    "api-authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "bola",
    "idor",
    "api-authorization",
    "broken-access-control",
    "function-level-authorization",
    "authorization"
  ],
  "written": true,
  "commands": [
    "curl",
    "ffuf"
  ],
  "tools": [
    "burp-suite"
  ],
  "labs": [
    "portswigger-access-control-and-idor"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "secure-code-reviewer"
  ],
  "references": [
    {
      "title": "OWASP: API1 Broken Object Level Authorization",
      "url": "https://owasp.org/www-project-api-security/",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Web Security Academy: IDOR labs",
      "url": "https://portswigger.net/web-security/access-control/idor",
      "kind": "tutorial"
    },
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05",
  "depth": "standard"
}
---
## In plain words

Every object (an order, a file, a profile) should be checked against the caller before being returned. Object-level authorization is that per-object check.

## Definition

The control that verifies the requesting principal is permitted to access the specific object identified in the request.

## Why it matters

Missing object-level checks are the root cause of IDOR/BOLA, a leading cause of large data exposures.

## Core concepts

- **Object identifier**: ID in path, query, body or header.
- **Ownership check**: record belongs to the caller or caller has a role on it.
- **Indirect references**: per-user mapping instead of raw IDs.
- **GUIDs are not authorization**: unguessable is not the same as allowed.

## How it works

1. Resolve the object from the ID.
2. Compare owner/permissions with the caller.
3. Return the object or a denial.
4. Log denied attempts.

## Worked example

Parameterised ownership filter: `SELECT * FROM orders WHERE id = ? AND user_id = ?`. With the wrong user the query returns no row and the API replies 404.

## Attack scenarios

Enumerating IDs for mass exposure; guessing GUIDs leaked elsewhere; using one endpoint's ID in another endpoint that forgot the check.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Ownership in the data-access layer, tests with two users for each endpoint, code review of every object fetch, monitoring for ID enumeration.

## Revision questions

- Why do GUIDs not fix IDOR?
- Where is the best place for the ownership check?
