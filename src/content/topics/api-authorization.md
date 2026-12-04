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
    "excessive-data-exposure"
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
      "title": "OWASP API Security Top 10 (2023)",
      "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/",
      "kind": "official"
    },
    {
      "title": "OWASP Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-285: Improper Authorization",
      "url": "https://cwe.mitre.org/data/definitions/285.html",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

Authentication proved **who** is calling. Authorization decides **what they may do**. In an API there are three questions on every request:

1. May this user call this **function** at all? (Is `DELETE /users/5` for admins only?)
2. May this user touch this **object**? (Is order 1002 theirs?)
3. May this user read or change this **field**? (Can they set `role` or see `salary`?)

Three of the OWASP API Top 10 (2023) items are failures of one of these questions, which tells you how common the problem is.

## Definition

API authorization is the enforcement, on the server, of rules about which authenticated callers may perform which operations on which objects and properties. In OWASP terms: **API1** Broken Object Level Authorization, **API3** Broken Object Property Level Authorization, and **API5** Broken Function Level Authorization.

## Why it matters

APIs expose IDs and functions directly, and they are designed to be called by programs, so changing an ID or a method costs an attacker nothing. Authorization bugs are hard to find with automated scanners because the scanner does not know who *should* own what. That makes them a strength of careful manual testers.

## Core concepts

- **Object level** (API1): check ownership or relationship for every object ID received.
- **Property level** (API3): check which fields a caller may read (excessive data exposure) and write (mass assignment).
- **Function level** (API5): check the caller's role for every operation, including admin ones.
- **Deny by default**: an endpoint without a rule should refuse.
- **Centralised policy**: one authorization layer used by every endpoint, rather than checks copied by hand.
- **Models**: RBAC (roles), ABAC (attributes such as department or region), ReBAC (relationships such as "member of this project").

## How it works

Correct pattern in a handler (pseudocode in Python style):

```python
@app.get("/api/v2/orders/<int:order_id>")
@require_login
def get_order(order_id):
    order = Order.get(order_id)
    if order is None:
        abort(404)
    if not policy.can(current_user, "read", order):   # object level
        abort(404)                                    # do not confirm it exists
    return OrderPublicSchema().dump(order)            # property level (read)
```

```python
@app.delete("/api/v2/users/<int:uid>")
@require_role("admin")                                # function level
def delete_user(uid): ...
```

The key ideas: the check runs on the **server**, uses the identity from the **token** (never a `userId` the client sends), and happens on **every** request.

## Worked example: the two-account matrix

Create user A, user B and, if possible, an admin. For each endpoint, fill a matrix:

| Request | As owner | As other user | As low role | No token |
|---|---|---|---|---|
| GET /orders/1001 (A's) | 200 ✔ | ? | ? | ? |
| PATCH /orders/1001 | 200 ✔ | ? | ? | ? |
| DELETE /admin/users/7 | n/a | ? | ? | ? |

Replay each request with B's token, then a low-role token, then none. Every unexpected `200` is a finding. Burp extensions such as Autorize automate this replay.

## Attack scenarios

- Changing an object ID to read or modify another user's data (BOLA).
- Calling admin endpoints as a normal user (BFLA), often by guessing paths like `/admin/` or changing `GET` to `DELETE`.
- Adding `"role":"admin"` or `"verified":true` to an update request (mass assignment).
- Reading sensitive fields returned in full objects (excessive data exposure).
- Trusting a client-sent `X-User-Id` header or `userId` body field.

## Common mistakes

- Checking authorization in the front end only (hiding buttons).
- Protecting `GET` but forgetting `PUT`, `PATCH` and `DELETE` on the same route.
- Different checks in REST and GraphQL versions of the same feature.
- Relying on random UUIDs instead of real checks.

## Defences

- Enforce authorization in one central, server-side layer and deny by default.
- Derive the user's identity from the validated token only.
- Check object ownership, role and field permissions on every request.
- Use explicit response and input schemas (allowlists of fields).
- Write automated tests that call endpoints as the wrong user and expect refusal.

## Practical exercises

1. Build the two-account matrix for a lab API and complete it.
2. Complete the PortSwigger access control labs (see the linked lab).
3. Read one small open-source API project and find where (or whether) it checks object ownership.

## Revision questions

1. What are the three levels of API authorization, and which OWASP API Top 10 items match them?
2. Why must identity come from the token instead of a request parameter?
3. Why do scanners struggle to find authorization bugs?
4. What is "deny by default"?
5. Why might you return `404` instead of `403` for another user's object?
