---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "Broken Access Control",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 168,
  "prerequisites": [
    "authorization"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authorization",
    "idor",
    "bola",
    "http-methods",
    "jwt",
    "authentication-vulnerabilities"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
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
      "title": "PortSwigger: Access control vulnerabilities",
      "url": "https://portswigger.net/web-security/access-control",
      "kind": "tutorial"
    },
    {
      "title": "OWASP Top 10: A01 Broken Access Control",
      "url": "https://owasp.org/Top10/A01_2021-Broken_Access_Control/",
      "kind": "official"
    },
    {
      "title": "CWE-284: Improper Access Control",
      "url": "https://cwe.mitre.org/data/definitions/284.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

Broken access control means the application **forgot or misapplied a rule** about who can do what. Picture an office where the door to the manager's room only has a "Staff only" sign and no lock. Everyone obeys the sign until one person does not. In a web app, the "sign" is the hidden button or the unlinked URL, and the "lock" is a server-side check that is missing.

## Definition

Broken access control is a vulnerability class where users can act outside their intended permissions: reading other users' data, changing it, or using functions reserved for higher roles. It is the failure of the authorization rules described in the authorization topic.

## Why it matters

It sits at number one in the OWASP Top 10 (2021). It leaks personal data, lets attackers take over accounts, and turns any low-privilege account into an admin. Because every application has its own rules, scanners miss most of these bugs.

## Core concepts

- **Vertical escalation**: a user reaches admin features.
- **Horizontal escalation**: a user reaches another user's data. The most common form is an **IDOR** (insecure direct object reference).
- **Unprotected functionality**: an admin page exists at `/admin` or `/admin-9f3a` and relies on nobody finding it.
- **Parameter-based control**: the role or user ID is taken from a request value the user can edit.
- **Platform bypass**: the front end blocks `/admin` but the back end honours `X-Original-URL: /admin`, or the rule only matches one letter case.
- **Multi-step processes**: step 1 checks permission, but step 3 does not recheck.
- **Referer-based or location-based control**: relying on headers that the client controls.

## How it works

A request that should be refused:

```http
GET /admin/users HTTP/1.1
Host: app.example.test
Cookie: session=normal-user-token
```

Secure response:

```http
HTTP/1.1 403 Forbidden
```

Broken response:

```http
HTTP/1.1 200 OK
Content-Type: application/json

[{"id":1,"email":"admin@example.test"}, ...]
```

## Worked example: a role stored in a cookie

An application sets a cookie after login:

```http
Set-Cookie: role=user
```

and checks it like this:

```python
if request.cookies.get("role") == "admin":
    return render_admin_panel()
```

A tester changes the cookie in the browser developer tools from `role=user` to `role=admin` and reloads `/admin`. The panel opens. The fix is to store the role on the server, tied to the session, and never read it from anything the user can change:

```python
if session_user().role == "admin":
    return render_admin_panel()
```

A second example: `POST /profile/update` accepts `{"name":"Sam"}` and the developer saves every JSON field directly. Adding `"isAdmin": true` to the request is called **mass assignment**. The fix is to copy only an allow-list of fields (`name`, `email`) into the model.

## Attack scenarios

- Reading `/api/users/101/orders` as user 100.
- Changing `userId=100` to `userId=101` in a hidden form field.
- Visiting `/admin/deleteUser?id=5` as a normal user.
- Using `PUT` on a resource that only blocks `POST`.
- Adding `X-Original-URL: /admin` to bypass a front-end block.
- Using a lower-privilege API key against an endpoint that only checks "any valid key".

## Common mistakes

- Relying on obscure URLs.
- Checking access in the page code but not in the API it calls.
- Doing the check once and not on every step of a workflow.
- Returning more fields than the page shows, expecting the front end to hide them.

## Defences

- Deny by default, and enforce rules on the server for every request and every method.
- Keep roles and ownership on the server side, tied to the session.
- Scope database queries by owner.
- Use an allow-list of fields when binding request data to objects.
- Use unpredictable identifiers as an extra layer, never as the only layer.
- Test with several roles, automate access tests, and log denials.

## Practical exercises

1. In a PortSwigger lab, solve one vertical and one horizontal access control lab and write down which check was missing.
2. In an app you own, list every endpoint and mark which role may call each. Test the "no" cells.
3. Write a test that fails if a normal user can read another user's order.

## Revision questions

1. What is the difference between an IDOR and a vertical privilege escalation?
2. Why is a role value in a cookie unsafe?
3. What is mass assignment and how do you prevent it?
4. Why can a rule on `POST /admin` still leave the application open?
5. Why are scanners poor at finding broken access control?
