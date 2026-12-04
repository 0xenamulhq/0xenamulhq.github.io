---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "Sessions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 138,
  "prerequisites": [
    "cookies"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cookies",
    "authentication",
    "session-management-vulnerabilities",
    "jwt"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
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
      "title": "MDN: HTTP cookies",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
      "kind": "official"
    }
  ]
}
---
## Definition

A session is the server's record that a series of requests belong to the same authenticated user. It starts at login, carries identity between requests and ends at logout or expiry.

## Why it matters

HTTP does not remember anything between requests, so session handling is where authentication becomes practical. Weak sessions defeat strong passwords.

## Core concepts

- **Session identifier**: an unguessable value that refers to server-side state, usually in a cookie.
- **Server-side session**: data stored on the server and looked up by ID.
- **Token-based session**: state is inside a signed token (for example a JWT) the client sends back.
- **Lifetime**: idle timeout and absolute timeout.
- **Privilege change**: login, logout and role change are the moments when the session should be renewed.

## How it works

1. The user submits credentials.
2. The server verifies them, creates a session record and sends its ID in a cookie.
3. On each later request the server reads the cookie, finds the record and treats the request as that user.
4. On logout or timeout the record is deleted, so the ID stops working.

Server-side sessions are easy to revoke. Signed tokens avoid a lookup but are harder to revoke and push validation mistakes into every service.

## Attack scenarios

- **Fixation**: a known session ID survives login.
- **Hijacking** after the ID is stolen from a log, URL, network or XSS.
- **Weak randomness** making IDs guessable.
- **Missing invalidation**: a session still works after logout or a password change.
- **Concurrent use** from many places going unnoticed.

## Defences

- Random IDs from a cryptographic source with enough length.
- Renew the ID after login and privilege changes.
- Idle and absolute timeouts, and real server-side invalidation.
- Never put session IDs in URLs.
- Bind sessions to risk signals where appropriate and let users see and end active sessions.

## Practical exercises

1. In a lab, log in, copy the cookie, log out, and replay the old cookie to see if it still works.
2. List three places a session ID could leak and how you would prevent each.

## Revision questions

1. What is the difference between a server-side session and a signed token?
2. Why is session fixation fixed by renewing the ID at login?
3. When should a session be invalidated?
