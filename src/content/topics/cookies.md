---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "Cookies",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 137,
  "prerequisites": [
    "http-headers"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sessions",
    "same-origin-policy",
    "http-headers",
    "session-management-vulnerabilities"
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
      "title": "MDN: Using HTTP cookies",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
      "kind": "official"
    },
    {
      "title": "RFC 6265: HTTP State Management Mechanism",
      "url": "https://www.rfc-editor.org/rfc/rfc6265",
      "kind": "standard"
    },
    {
      "title": "OWASP Session Management Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## Definition

A cookie is a small piece of data that a server asks the browser to store and send back on later requests to the same site. Cookies are how stateless HTTP remembers who you are.

## Why it matters

Session cookies are the keys to logged-in accounts. Stealing, fixing or forging one often means account takeover, so cookie attributes are a basic part of every web security review.

## Core concepts

- **Set-Cookie** (response) creates a cookie; **Cookie** (request) sends it back.
- **Domain and Path** decide which requests include it.
- **Secure**: only send over HTTPS.
- **HttpOnly**: JavaScript cannot read it, which limits theft through XSS.
- **SameSite**: Strict, Lax or None controls whether it is sent on cross-site requests, which limits CSRF.
- **Expires or Max-Age**: without them it is a session cookie that disappears when the browser closes.

## How it works

```http
HTTP/1.1 200 OK
Set-Cookie: session=Zq3xV...; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=3600
```

```http
GET /account HTTP/1.1
Host: shop.example.test
Cookie: session=Zq3xV...
```

The server uses the cookie value to look up a session record (or to validate a signed token) and decide who the user is. The cookie is only a reference or a proof; it should be long, random and unguessable.

## Attack scenarios

- **Theft through XSS** when the cookie lacks HttpOnly.
- **Sniffing** on plain HTTP when Secure is missing.
- **Session fixation**: an attacker sets a known session ID before the victim logs in and the application keeps it afterwards.
- **CSRF** when cookies are sent on cross-site requests.
- **Predictable values** that let an attacker guess another user's cookie.

## Defences

- Set Secure, HttpOnly and an explicit SameSite on session cookies.
- Generate session IDs with a cryptographic random source and issue a new one at login.
- Expire sessions and invalidate them on logout and password change.
- Use the `__Host-` prefix for cookies that must be tied to the exact host and HTTPS.

## Practical exercises

1. In your browser's developer tools, list the cookies of a site you own and note which flags are set.
2. Log in to a lab application and check that the session ID changes after login.

## Revision questions

1. What does HttpOnly protect against, and what does it not protect against?
2. How does SameSite=Lax change what a malicious site can do?
3. Why must the server issue a new session ID at login?
