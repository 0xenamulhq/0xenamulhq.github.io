---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "Function-level authorization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 198,
  "prerequisites": [
    "api-authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "api-authorization",
    "object-level-authorization",
    "broken-access-control",
    "api-discovery",
    "rbac"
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
      "title": "OWASP API Security Top 10 (2023): API5 Broken Function Level Authorization",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa5-broken-function-level-authorization/",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Access control vulnerabilities",
      "url": "https://portswigger.net/web-security/access-control",
      "kind": "tutorial"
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

Object-level authorization asks "is this **thing** yours?". Function-level authorization asks "are you allowed to **do this kind of action** at all?". A normal customer should not be able to call "delete any user", "change prices" or "export all orders", even if they discover the endpoint. When the API forgets to check the caller's role, you get **Broken Function Level Authorization (BFLA)**: privilege escalation through the API.

## Definition

Function-level authorization is the server-side enforcement of which roles or permissions may invoke each API operation (endpoint plus method). Failures are **API5: Broken Function Level Authorization** in the OWASP API Security Top 10 (2023), typically leading to vertical privilege escalation.

## Why it matters

Admin and internal functions are high-impact by design: user management, refunds, configuration, data export. In APIs they often sit next to normal endpoints with predictable names, and many teams rely on the front end hiding the admin buttons. An attacker does not use the front end.

## Core concepts

- **Vertical escalation**: a low-privilege user performs a higher-privilege action.
- **Role and permission checks**: per operation, not per page.
- **Method matters**: `GET /users/5` may be fine for the user; `DELETE /users/5` must be admin-only.
- **Predictable admin paths**: `/admin/`, `/internal/`, `/manage/`, `/v2/users/{id}/role`.
- **Mixed routers**: admin and user endpoints in the same controller make it easy to forget a decorator.
- **Deny by default**: an operation with no declared permission should be refused.

## How it works

Declaring permissions per operation (Python Flask style):

```python
@app.post("/api/v2/refunds")
@require_permission("refunds:create")     # only support staff
def create_refund(): ...

@app.get("/api/v2/orders/<int:oid>")
@require_permission("orders:read:own")    # any customer, plus an object check inside
def get_order(oid): ...
```

A safer pattern is a route table where every route must declare a permission, and a startup test fails if any route has none.

## Worked example: escalating from customer to admin in a lab

1. As an admin test user, use the admin panel with Burp running. Note every admin API call, for example `POST /api/v2/users/7/role` with `{"role":"support"}`.
2. Log in as a normal customer and copy their token.
3. In Repeater, resend each admin request with the customer's token.
4. Also try method switches on customer endpoints (`GET /api/v2/users/7` → `PUT`, `DELETE`) and path guesses (`/api/v2/admin/users`).
5. Any `200` or changed data is BFLA. Report the exact request, the role used and the impact.

If you have no admin account, use API discovery (JavaScript files, OpenAPI specs) to find admin operations, then test them as a normal user.

## Attack scenarios

- A customer calls `DELETE /api/users/{id}` and removes other accounts.
- A user calls `POST /api/users/{own id}/role` and makes themselves admin.
- An "internal" export endpoint (`/internal/reports/all-customers.csv`) has no role check.
- A feature-flagged or beta admin function is deployed without permissions.
- GraphQL mutations such as `promoteUser` are callable by anyone.

## Common mistakes

- Hiding admin buttons in the UI and calling that access control.
- Checking role on the admin page's HTML route but not on the API it calls.
- Relying on a request header or JWT claim the client can set (`X-Role: admin`) without verification.
- Different rules across REST, GraphQL and mobile endpoints for the same function.

## Defences

- Enforce role or permission checks on the server for every operation, in one central place.
- Deny by default and make "permission declared" a build or test requirement.
- Separate admin APIs (different router, host or gateway policy) and restrict them further (network, MFA).
- Take roles from server-side data or verified token claims, never from client input.
- Test each admin operation with a non-admin token in automated tests.

## Practical exercises

1. Complete the PortSwigger access control labs on vertical privilege escalation.
2. For a lab API, list all operations and label each with the minimum role it should need. Then test each label.
3. Explain the difference between BOLA and BFLA with one example of each.

## Revision questions

1. What is the difference between object-level and function-level authorization?
2. Why does hiding admin buttons not prevent BFLA?
3. How can changing only the HTTP method reveal a BFLA bug?
4. How can you find admin operations without an admin account?
5. What does "deny by default" mean for a new endpoint?
