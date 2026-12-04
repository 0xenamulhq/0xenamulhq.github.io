---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Access control and identity flaws",
  "title": "Session management vulnerabilities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 170,
  "prerequisites": [
    "sessions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sessions",
    "cookies",
    "cross-site-request-forgery",
    "jwt",
    "authentication-vulnerabilities",
    "cross-site-scripting-xss"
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
      "title": "OWASP Session Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Authentication (session topics)",
      "url": "https://portswigger.net/web-security/authentication",
      "kind": "tutorial"
    },
    {
      "title": "MDN: Using HTTP cookies",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
      "kind": "official"
    }
  ]
}
---
## In plain words

After you log in, the server hands your browser a **wristband** (the session ID). Every later request shows the wristband instead of your password. Session management vulnerabilities are about the wristband: it can be guessed, stolen, reused, never taken off, or forced onto you by someone else. Whoever holds a valid wristband *is* you, as far as the server can tell.

## Definition

Session management vulnerabilities are weaknesses in how a server creates, delivers, protects, renews and ends sessions, letting an attacker use or take over another user's session.

## Why it matters

Stealing a session skips the password and MFA entirely, because they were already satisfied. This is why attackers target session cookies and tokens, and why protecting them is as important as protecting passwords.

## Core concepts

- **Session ID**: a random token that the server maps to a user. It must be long and unpredictable.
- **Session fixation**: the attacker gives the victim a known session ID before login. If the server keeps the same ID after login, the attacker now has an authenticated session.
- **Session hijacking**: stealing a valid ID through XSS, network sniffing on plain HTTP, logs or URLs.
- **Cookie flags**: `HttpOnly` (scripts cannot read it), `Secure` (HTTPS only), `SameSite` (limits cross-site sending).
- **Lifetime**: idle timeout, absolute timeout, and invalidation at logout and password change.
- **Session in the URL** (`?sid=abc`) leaks through the `Referer` header, history and shared links.

## How it works

A healthy flow:

```http
HTTP/1.1 200 OK
Set-Cookie: session=Zk3qJ...48 random chars...; HttpOnly; Secure; SameSite=Lax; Path=/
```

Later requests send `Cookie: session=Zk3qJ...`. On logout the server deletes the record, so the cookie value stops working even if someone kept a copy.

## Worked example: session fixation

1. The attacker visits the site and receives `session=AAA111` (not logged in).
2. The attacker sends the victim a link that forces that ID, for example through a vulnerable parameter or a sub-domain that can set cookies for the parent domain.
3. The victim logs in. The vulnerable server keeps `AAA111` and now marks it authenticated.
4. The attacker uses `session=AAA111` and is logged in as the victim.

The fix is to **issue a new session ID at login** (and at any privilege change) and discard the old one:

```python
def login(user):
    session.clear()          # drop the pre-login session
    session.regenerate_id()  # brand-new random ID
    session["user_id"] = user.id
```

Another example, weak IDs. If sessions are `user42-1700000000`, a tester can build the ID for other users. IDs must come from a cryptographically secure random generator with enough length (at least 64 bits of entropy, and in practice 128 bits).

## Attack scenarios

- Cookie stolen by XSS because `HttpOnly` is missing.
- Cookie sniffed because the site (or a sub-resource) uses HTTP or lacks `Secure`.
- Fixation, as above.
- Session never invalidated at logout, so an old stolen cookie keeps working.
- Predictable or short IDs guessed by brute force.
- Session tokens in URLs leaked through logs, shared links and `Referer`.
- Cross-site request forgery when `SameSite` is not set and no token protects state-changing requests.

## Common mistakes

- Treating logout as "delete the cookie in the browser" without ending the session on the server.
- Long sessions with no idle timeout.
- Using the same session ID before and after login.
- Putting sensitive data in a client-side session (like an unsigned cookie).

## Defences

- Generate IDs with a secure random generator, 128 bits or more.
- Set `HttpOnly`, `Secure` and `SameSite=Lax` (or `Strict`), and use a `__Host-` prefix where it fits.
- Regenerate the ID at login, privilege change and password change.
- Enforce idle and absolute timeouts, and invalidate server-side at logout.
- Never put IDs in URLs.
- Bind high-risk actions to re-authentication.
- Add CSRF tokens on state-changing requests.

## Practical exercises

1. In your browser tools, open the cookies of a site you use and write down the flags on its session cookie. Which are missing?
2. In a lab app, log in and check whether the session ID changes. Log out and replay the old cookie with `curl -b`.
3. Explain how `HttpOnly` limits what XSS can do, and what it does not stop.

## Revision questions

1. What is session fixation and what is the single most important fix?
2. What do `HttpOnly`, `Secure` and `SameSite` each protect against?
3. Why is putting a session ID in a URL dangerous?
4. After logout, should an old cookie still work? Why not?
5. How long and how random should a session ID be?
