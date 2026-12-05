---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Identity on the web",
  "title": "Authorization",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 148,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [
    "b16-identity-and-access-management"
  ],
  "related": [
    "authentication",
    "broken-access-control",
    "idor",
    "bola",
    "sessions",
    "jwt",
    "api-authorization"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "web-application-penetration-tester",
    "application-security-engineer",
    "penetration-tester",
    "secure-code-reviewer",
    "web-security-specialist"
  ],
  "references": [
    {
      "title": "PortSwigger Web Security Academy: Access control labs",
      "url": "https://portswigger.net/web-security/access-control",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: Authorization Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
      "kind": "standard"
    },
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    }
  ],
  "depth": "standard"
}
---
## In plain words

Authentication asks "who are you?". Authorization asks "are you allowed to do *this*, to *that*?" It must be asked every time, on the server.

## Definition

Authorization is the enforcement of what an authenticated principal may access or perform, based on roles, attributes, ownership and context.

## Why it matters

Broken access control tops the OWASP Top 10. Authorization bugs are everywhere and are the main source of high-impact bounty findings (IDOR, privilege escalation, forced browsing).

## Core concepts

- **Vertical vs horizontal**: higher role vs other users' data.
- **Object-level and function-level**: per-record and per-action checks.
- **Deny by default**: no rule means no access.
- **Server-side enforcement**: hiding a button is not a control.
- **Models**: RBAC, ABAC, ownership checks.

## How it works

1. Identify the principal and its attributes.
2. Identify the object and action.
3. Evaluate policy on the server for every request.
4. Log denials.

## Worked example

With two lab accounts A and B, capture a request as A that fetches A's record, then replay it with B's session. If B receives A's data, object-level authorization is missing.

## Attack scenarios

Changing IDs, calling admin endpoints as a normal user, using a different HTTP method, or skipping a workflow step to reach a function the UI never offered you.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Central authorization layer, deny by default, check ownership on every object access, test with multiple roles, avoid trusting client-sent role or ID fields.

## Revision questions

- Horizontal vs vertical privilege escalation?
- Why is hiding a UI element not authorization?
- How do you test with two accounts?
