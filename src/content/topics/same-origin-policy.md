---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Browser security model",
  "title": "Same-Origin Policy",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 150,
  "prerequisites": [
    "javascript",
    "dom",
    "http"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cors",
    "csp",
    "dom",
    "cross-site-request-forgery"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "curl"
  ],
  "tools": [
    "browser-devtools",
    "burp-suite"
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
      "title": "MDN: Same-origin policy",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy",
      "kind": "official"
    },
    {
      "title": "RFC 6454: The Web Origin Concept",
      "url": "https://www.rfc-editor.org/rfc/rfc6454",
      "kind": "standard"
    },
    {
      "title": "PortSwigger: Same-origin policy",
      "url": "https://portswigger.net/web-security/cors/same-origin-policy",
      "kind": "tutorial"
    }
  ]
}
---
## Definition

The same-origin policy (SOP) is the browser rule that restricts how a page from one origin can read data from another origin. An origin is the combination of scheme, host and port.

## Why it matters

Without it, any website you visit could read your email or bank pages in other tabs. Many web attacks are attempts to get around SOP, and many defences (CORS, CSP, SameSite cookies) exist to relax or reinforce it deliberately.

## Core concepts

- **Origin**: `https://app.example.test:443` differs from `http://app.example.test` (scheme) and `https://api.example.test` (host).
- **Reading versus sending**: a page can often send requests across origins (forms, images, scripts) but cannot read the response unless the other origin allows it.
- **Embedding is allowed**: scripts, images and stylesheets can be loaded from other origins.
- **Cookies are not origin-isolated in the same way**: they follow domain, path and SameSite rules, which is why CSRF exists.
- **Relaxations**: CORS headers, `postMessage` and `document.domain` (legacy).

## How it works

When JavaScript on `https://a.test` runs `fetch('https://b.test/data')`, the browser sends the request (subject to CORS rules) but blocks the script from reading the response unless `b.test` replies with a suitable `Access-Control-Allow-Origin` header. Rendering that response in an iframe does not give the parent page access to its content either.

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://a.test
```

## Attack scenarios

- **CORS misconfiguration** that reflects any origin lets an attacker's page read private data.
- **XSS** runs in the victim origin, so SOP does not stop it.
- **CSRF** works because the browser still sends cookies with cross-site requests.
- **DNS rebinding** changes what a host name points to so a page can reach internal services.
- **Overly broad `postMessage` handlers** accept messages from any origin.

## Defences

- Keep CORS allow-lists explicit; never reflect arbitrary origins with credentials.
- Use SameSite cookies and anti-CSRF tokens.
- Check `event.origin` in `postMessage` handlers.
- Use a Content Security Policy and avoid XSS.
- Validate the `Host` header on internal services.

## Practical exercises

1. Write down whether each pair is same-origin: `http://a.test` and `https://a.test`; `https://a.test` and `https://a.test:8443`; `https://a.test/x` and `https://a.test/y`.
2. In a lab, call another origin with `fetch` and watch the browser console error when CORS headers are missing.

## Revision questions

1. What three parts make up an origin?
2. Why can a page send a cross-origin request but not read the response?
3. Why does SOP not protect against XSS?
