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
  "depth": "standard"
}
---
## In plain words

Some actions (delete a user, export everything, change a price) should only be available to certain roles. Function-level authorization is checking the role for the action itself.

## Definition

The control that verifies the caller's role or permissions permit the requested function or endpoint, independent of any particular object.

## Why it matters

Hidden admin endpoints reachable by ordinary users, and method-level gaps, give instant vertical privilege escalation.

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

## Revision questions

- How do you test method-level gaps?
- What does deny-by-default mean for new endpoints?
