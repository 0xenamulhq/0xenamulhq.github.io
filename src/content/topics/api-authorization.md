---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "API authorization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 195,
  "prerequisites": [
    "api-authentication"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authorization",
    "object-level-authorization",
    "function-level-authorization",
    "bola",
    "broken-access-control",
    "mass-assignment",
    "excessive-data-exposure",
    "api-authentication"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq"
  ],
  "tools": [
    "burp-suite"
  ],
  "labs": [
    "portswigger-access-control-and-idor"
  ],
  "roles": [
    "api-security-specialist",
    "application-security-engineer",
    "web-application-penetration-tester",
    "secure-code-reviewer"
  ],
  "references": [
    {
      "title": "OWASP: API Security Top 10: BOLA, BFLA",
      "url": "https://owasp.org/www-project-api-security/",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Web Security Academy: Access control labs",
      "url": "https://portswigger.net/web-security/access-control",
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

Authenticated is not the same as allowed. APIs must check, for every call, that this caller may touch this object and use this function.

## Definition

API authorization enforces object-level (BOLA), function-level (BFLA) and property-level permissions on each API request.

## Why it matters

BOLA is the number-one API risk; BFLA and mass assignment follow. They are the most common high-severity API bounty findings.

## Core concepts

- **BOLA**: access to other users' objects by changing identifiers. See [BOLA](../topics/bola/).
- **BFLA**: calling admin functions as a user. See [Function-level authorization](../topics/function-level-authorization/).
- **Property-level**: reading/writing fields you should not (mass assignment).
- **Scopes and roles**: what a token may do.

## How it works

1. Map endpoints and object IDs.
2. For each, test with another user's token.
3. Test privileged functions with a low-privilege token.
4. Test extra properties in requests.

## Worked example

Create two accounts. As A, `GET /api/orders/123`. Swap in B's token. A 200 with A's data means BOLA. Try `DELETE` and `PUT` too; method-level gaps are common.

## Attack scenarios

Mass data exposure through sequential IDs; role escalation by adding `"role":"admin"` to a profile update; hidden admin endpoints reachable by anyone.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Central policy checks, ownership checks in the data layer, deny by default, allowlisted writable properties, automated authorization tests.

## Revision questions

- BOLA vs BFLA?
- What is mass assignment?
