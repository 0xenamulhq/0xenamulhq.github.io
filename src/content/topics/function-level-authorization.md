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
    "rbac",
    "authorization",
    "bola"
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
      "title": "OWASP: API5 Broken Function Level Authorization",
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

Some actions (delete a user, export everything, change a price) should only be available to certain roles. Function-level authorization is checking the role for the action itself.

## Definition

The control that verifies the caller's role or permissions permit the requested function or endpoint, independent of any particular object.

## Why it matters

Hidden admin endpoints reachable by ordinary users, and method-level gaps, give instant vertical privilege escalation.

## Mental model

A locked door with the sign torn off is still unlocked — if the UI simply stops showing you the admin page, nothing stops you from walking up to that exact URL yourself.

## Deep dive

Function-level checks fail in two recognisable patterns. The first is forced browsing: an admin route exists, was never linked from the normal user's UI, and the server never checks role before serving it — anyone who discovers or guesses the path gets the admin response. The second, subtler pattern is method-level inconsistency: a developer protects `GET /api/users/5` with a role check but forgets that `DELETE /api/users/5` or `PUT /api/users/5/role` hits the same resource through a different HTTP method, and that check was only wired up on the one method they were thinking about when they wrote it. Both patterns share the same underlying cause as object-level authorization: checks applied ad hoc, per-handler, instead of enforced centrally and by default for every route and method.

## Core concepts

- **Role-based checks**: per endpoint and per method.
- **Forced browsing**: guessing admin URLs.
- **Method switching**: `GET` protected but `PUT` not.
- **Client-only controls**: hidden menu items are not security.

## How it works

1. Identify privileged functions.
2. Attempt each as a low-privilege user.
3. Try other methods and path variants.
4. Review responses for denial vs success.

## Worked example

As a normal lab user, request `/admin/users`, then `POST /api/users/5/role`. A success on either is a function-level flaw. Repeat with `PUT`, `PATCH` and `DELETE`.

## Attack scenarios

Account promotion, data export, configuration changes, and chaining with IDOR for full takeover.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Middleware enforcing role per route and method, deny by default, centralised policy, automated tests per role, no trust in client-supplied role fields.

## Whitebox: source to sink

```python
# Vulnerable: role check only on the method the developer thought to protect
@app.route('/api/users/<id>', methods=['GET'])
@require_role('admin')
def get_user(id): ...

@app.route('/api/users/<id>/role', methods=['PUT'])   # forgotten!
def set_role(id):
    db.update_role(id, request.json['role'])

# Fixed: middleware enforces role for every method on every matching route
@app.route('/api/users/<id>/role', methods=['PUT'])
@require_role('admin')
def set_role(id):
    db.update_role(id, request.json['role'])
```

## Practise this (labs, in order)

1. **OWASP API Security Top 10** (API5: BFLA): https://owasp.org/www-project-api-security/
2. As a low-privilege lab user, try every HTTP method (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) against a known-privileged endpoint, not just the one the UI uses.

## Chains

A forced-browsing find (an unlinked `/admin/users` page reachable by any logged-in user) combined with a function-level gap on `POST /api/users/<id>/role` lets a regular user both discover the admin panel and promote their own account to admin in two steps.

## Study real reports

**HackerOne Hacktivity**, search **"BFLA"**, **"privilege escalation"**: https://hackerone.com/hacktivity

## Interview questions

1. What is forced browsing and how do you test for it systematically?
2. Why does protecting `GET` but not `DELETE` on the same resource still count as a vulnerability?
3. Why is 'the menu doesn't show that option' never a valid answer to 'is this protected'?

## Revision questions

- How do you test method-level gaps?
- What does deny-by-default mean for new endpoints?
