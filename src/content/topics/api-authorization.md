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
  "depth": "deep"
}
---
## In plain words

Authenticated is not the same as allowed. APIs must check, for every call, that this caller may touch this object and use this function.

## Definition

API authorization enforces object-level (BOLA), function-level (BFLA) and property-level permissions on each API request.

## Why it matters

BOLA is the number-one API risk; BFLA and mass assignment follow. They are the most common high-severity API bounty findings.

## Mental model

Authentication answers 'whose key is this'; authorization has to answer it again for every single object and every single function that key tries to touch — skip that second question anywhere, and you have an API bug.

## Deep dive

BOLA (broken object-level authorization) and BFLA (broken function-level authorization) are the same root mistake applied at two different granularities: BOLA is 'this caller can fetch/modify *an object* they don't own,' BFLA is 'this caller can invoke *a function/endpoint* their role shouldn't reach.' Property-level issues (mass assignment) are a third, subtler variant — the object-and-function checks pass, but the request is allowed to set fields it shouldn't (`role: admin` tucked into a profile-update body that the handler blindly maps onto the database record). All three share the same fix pattern: a central, server-side policy check applied consistently, rather than authorization logic copy-pasted (and inevitably forgotten) into each individual handler.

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

## Whitebox: source to sink

```python
# Vulnerable: mass assignment — whatever fields the client sends get written
@app.route('/api/profile', methods=['PUT'])
@require_login
def update_profile():
    db.update_user(current_user.id, **request.json)   # includes "role" if sent

# Fixed: explicit allowlist of writable fields, checked against role separately
ALLOWED_FIELDS = {'display_name', 'bio'}
@app.route('/api/profile', methods=['PUT'])
@require_login
def update_profile():
    updates = {k: v for k, v in request.json.items() if k in ALLOWED_FIELDS}
    db.update_user(current_user.id, **updates)
```

## Practise this (labs, in order)

1. **OWASP API Security Top 10** (API1: BOLA, API5: BFLA): https://owasp.org/www-project-api-security/
2. **PortSwigger — Access control labs**: https://portswigger.net/web-security/access-control

## Chains

BOLA leaks another user's full profile including an internal `role` field's exact shape; that knowledge then informs a mass-assignment payload (`"role":"admin"`) sent to the profile-update endpoint, achieving vertical privilege escalation.

## Study real reports

**HackerOne Hacktivity**, search **"BOLA"**, **"mass assignment"**: https://hackerone.com/hacktivity

## Interview questions

1. Define BOLA and BFLA with one example each.
2. What is mass assignment and why does an allowlist fix it?
3. Why should authorization logic live in one central place rather than per-handler?

## Revision questions

- BOLA vs BFLA?
- What is mass assignment?
