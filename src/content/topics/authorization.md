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
  "depth": "deep"
}
---
## In plain words

Authentication asks "who are you?". Authorization asks "are you allowed to do *this*, to *that*?" It must be asked every time, on the server.

## Definition

Authorization is the enforcement of what an authenticated principal may access or perform, based on roles, attributes, ownership and context.

## Why it matters

Broken access control tops the OWASP Top 10. Authorization bugs are everywhere and are the main source of high-impact bounty findings (IDOR, privilege escalation, forced browsing).

## Mental model

Authentication is a bouncer checking ID at the door; authorization is a second bouncer, standing at every single room inside, checking the same ID again against a list for that specific room.

## Deep dive

The single most common authorization bug is skipping the second bouncer: a system authenticates once (you have a valid session) and then conflates that with every later decision, instead of re-checking, server-side, for every object and every action. This splits into two independent axes: horizontal (can user A see user B's data, where both have the same role) and vertical (can a low-privilege user reach a high-privilege function). A deny-by-default posture — where a new endpoint is inaccessible until a rule explicitly grants it — catches both by construction; an allow-by-default posture (new endpoints are open unless someone remembers to lock them) is why forgotten endpoints are such a reliable bug class.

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

## Whitebox: source to sink

```python
# Vulnerable: authenticates the caller, never checks they own the record
@app.route('/api/orders/<id>')
@require_login
def get_order(id):
    return jsonify(db.get_order(id))        # any logged-in user, any order

# Fixed: authorization asked again, per object, on the server
@app.route('/api/orders/<id>')
@require_login
def get_order(id):
    order = db.get_order(id)
    if order.user_id != current_user.id and not current_user.is_admin:
        abort(403)
    return jsonify(order)
```

## Practise this (labs, in order)

1. **PortSwigger — Access control labs**: https://portswigger.net/web-security/access-control
2. **OWASP Authorization Cheat Sheet**: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html

## Chains

A horizontal bug (swap an ID, see another user's data) and a vertical bug (reach an admin endpoint) often chain together: read another user's password-reset token via horizontal IDOR, then use it to escalate vertically into their admin account.

## Study real reports

**HackerOne Hacktivity**, search **"IDOR"**, **"privilege escalation"**, **"broken access control"**: https://hackerone.com/hacktivity

## Interview questions

1. Horizontal vs vertical privilege escalation — give an example of each.
2. Why is deny-by-default stronger than allow-by-default for new endpoints?
3. Why does hiding a UI button never count as an authorization control?
4. How would you test an endpoint with two accounts of the same role?

## Revision questions

- Horizontal vs vertical privilege escalation?
- Why is hiding a UI element not authorization?
- How do you test with two accounts?
