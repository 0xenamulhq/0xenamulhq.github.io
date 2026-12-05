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
  "depth": "deep"
}
---
## In plain words

Every object (an order, a file, a profile) should be checked against the caller before being returned. Object-level authorization is that per-object check.

## Definition

The control that verifies the requesting principal is permitted to access the specific object identified in the request.

## Why it matters

Missing object-level checks are the root cause of IDOR/BOLA, a leading cause of large data exposures.

## Mental model

An unguessable ID is a lock with no visible keyhole — it still isn't a lock if the server never actually checks who's turning it.

## Deep dive

The mistake that produces IDOR/BOLA is almost always structural, not cryptographic: a handler resolves an object purely from the ID in the request (`SELECT * FROM orders WHERE id = ?`) and returns it, with no second condition tying that object back to the caller. Switching from sequential integers to GUIDs is a common half-fix that only raises the cost of *guessing* an ID — it does nothing if the ID leaks through another channel (a shared link, a different endpoint's response, a referrer header) or if an attacker only needs one valid ID, which is trivial to obtain from their own account. The durable fix is pushing the ownership check into the data-access layer itself, so it's structurally impossible to fetch an object without also filtering by the caller — `WHERE id = ? AND user_id = ?` — rather than relying on every single call site remembering to check separately.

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

## Whitebox: source to sink

```sql
-- Vulnerable: object resolved by ID alone
SELECT * FROM orders WHERE id = ?;

-- Fixed: ownership baked into the query itself
SELECT * FROM orders WHERE id = ? AND user_id = ?;
-- wrong user -> zero rows -> handler returns 404, not someone else's data
```

## Practise this (labs, in order)

1. **PortSwigger — IDOR labs**: https://portswigger.net/web-security/access-control/idor
2. Test with two accounts: capture a request as account A, swap in account B's session/token, replay, and see what comes back.

## Chains

Sequential or leaked IDs enumerated across an object-level flaw can mass-harvest every user's private records in one scripted sweep — a single missing `WHERE user_id = ?` clause becomes a full data breach.

## Study real reports

**HackerOne Hacktivity**, search **"IDOR"**: https://hackerone.com/hacktivity

## Interview questions

1. Why doesn't switching to GUIDs fix an object-level authorization bug?
2. Where's the most reliable place to put the ownership check, and why?
3. How would you test for this with only two low-privilege accounts?

## Revision questions

- Why do GUIDs not fix IDOR?
- Where is the best place for the ownership check?
