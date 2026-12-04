---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Browser security model",
  "title": "CORS",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 151,
  "prerequisites": [
    "same-origin-policy"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "same-origin-policy",
    "http-headers",
    "cross-site-request-forgery"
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
      "title": "PortSwigger: CORS",
      "url": "https://portswigger.net/web-security/cors",
      "kind": "tutorial"
    },
    {
      "title": "MDN: Cross-Origin Resource Sharing",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
      "kind": "official"
    }
  ]
}
---
## Definition

Cross-Origin Resource Sharing (CORS) is a set of HTTP headers that lets a server say which other origins may read its responses from browser JavaScript. It relaxes the same-origin policy in a controlled way.

## Why it matters

APIs often need to be called from other origins, so CORS is configured on most modern applications. A mistake can expose private data to any website the user visits.

## Core concepts

- **`Access-Control-Allow-Origin`**: the origin allowed to read the response.
- **`Access-Control-Allow-Credentials: true`**: allows cookies and auth with the request. It cannot be combined with `*`.
- **Preflight**: for non-simple requests the browser first sends an `OPTIONS` request asking which methods and headers are allowed.
- **`Vary: Origin`**: needed when the allowed origin depends on the request, so caches do not mix answers.
- CORS is enforced by the browser, not by the server. It does not stop `curl`.

## How it works

```http
GET /api/me HTTP/1.1
Host: api.example.test
Origin: https://app.example.test
Cookie: session=...
```

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.test
Access-Control-Allow-Credentials: true
Vary: Origin
```

The browser compares the `Origin` it sent with the allowed origin. If they match, the script can read the response. If not, the browser hides it.

## Attack scenarios

- **Reflected origin**: the server copies any `Origin` into `Access-Control-Allow-Origin` with credentials allowed, so any site can read a logged-in user's data.
- **Weak origin checks**: a regular expression that accepts `https://app.example.test.attacker.test` or any subdomain that is itself vulnerable to XSS.
- **`null` origin** trusted, which sandboxed documents can send.
- **Internal services** with permissive CORS reachable through a user's browser.

## Defences

- Keep an explicit allow-list of exact origins.
- Never reflect arbitrary origins, and never combine wildcard with credentials.
- Do not trust `null`.
- Add `Vary: Origin` when the header varies.
- Do not rely on CORS as access control: authenticate and authorise every request on the server.

## Practical exercises

1. In a lab app, send a request with `Origin: https://attacker.test` using `curl -i -H 'Origin: https://attacker.test'` and read the response headers.
2. Decide which of these configurations is safe and why: `*`; reflected origin with credentials; an exact allow-list.

## Revision questions

1. Why is `Access-Control-Allow-Origin: *` with credentials not allowed?
2. What does a preflight request check?
3. Why is CORS not an authentication mechanism?
