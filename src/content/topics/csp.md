---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Browser security model",
  "title": "CSP",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 152,
  "prerequisites": [
    "same-origin-policy"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cross-site-scripting-xss",
    "clickjacking",
    "http-headers",
    "browser-security-model"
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
      "title": "MDN: Content Security Policy",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP",
      "kind": "official"
    },
    {
      "title": "OWASP CSP Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger: Content security policy",
      "url": "https://portswigger.net/web-security/cross-site-scripting/content-security-policy",
      "kind": "tutorial"
    }
  ]
}
---
## In plain words

A Content Security Policy (CSP) is a **guest list** your server hands to the browser: "On this page, run scripts only from these places, load images only from these places." If an attacker manages to inject a script tag, the browser checks the list, sees the script is not on it, and refuses to run it. It does not fix the bug, but it can turn a successful XSS into a harmless one.

## Definition

CSP is an HTTP response header (`Content-Security-Policy`) that tells the browser which sources of scripts, styles, images, frames, connections and other content are allowed for a page. It is a defence-in-depth layer, mainly against XSS and clickjacking.

## Why it matters

XSS is hard to eliminate completely in a big application. A strict CSP limits the damage when one slips through. It also controls who may frame your pages and where forms may send data.

## Core concepts

- **Directive**: one rule, such as `script-src`, `img-src`, `connect-src`, `frame-ancestors`, `form-action`.
- **`default-src`**: the fallback for any directive you did not set.
- **Source values**: `'self'` (same origin), a host such as `https://cdn.example.test`, `'none'`, and keywords.
- **`'unsafe-inline'`**: allows inline scripts and handlers. It removes most of the protection, so avoid it.
- **Nonce**: a random value generated for each response. Only `<script nonce="...">` with the matching value runs.
- **Hash**: the SHA-256 of an exact inline script, allowed by that hash.
- **`'strict-dynamic'`**: scripts that a trusted script loads are trusted too.
- **Report-only mode**: `Content-Security-Policy-Report-Only` logs violations without blocking, which is how you test a new policy.

## How it works

```http
HTTP/1.1 200 OK
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-r4nd0m123'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
```

With this policy:

```html
<script nonce="r4nd0m123">init()</script>   <!-- runs: nonce matches -->
<script>alert(1)</script>                    <!-- blocked: no nonce -->
<img src=x onerror=alert(1)>                 <!-- blocked: inline handler not allowed -->
```

The browser console shows "Refused to execute inline script because it violates the following Content Security Policy directive".

## Worked example: weak vs stronger policy

A tester reads the header:

```bash
curl -sI https://app.example.test/ | grep -i content-security-policy
```

Policy A: `script-src 'self' 'unsafe-inline' https://*.cdn.example.test`
- `'unsafe-inline'` lets an injected `<script>` run, so the policy gives almost no XSS protection.
- A wildcard CDN host may host user-uploaded or JSONP files, which can be used as a script source.

Policy B: `script-src 'nonce-{random}' 'strict-dynamic'; object-src 'none'; base-uri 'none'`
- Injected inline scripts have no nonce and are blocked. Missing `base-uri` or `object-src` are classic gaps, so they are set here.

Report both as findings with the specific directive and why it weakens the protection.

## Attack scenarios

- Bypass through an allowed host that serves JSONP or user content.
- Injecting a `<base>` tag to change where relative scripts load from when `base-uri` is missing.
- Dangling markup to steal tokens when scripts are blocked but images or forms are allowed.
- A nonce that is predictable or reused across responses.
- A policy delivered only in report-only mode, which blocks nothing.

## Common mistakes

- Adding `'unsafe-inline'` or `'unsafe-eval'` to make things work.
- Trusting whole CDNs.
- Forgetting that CSP does not replace output encoding.
- Never testing in report-only first.

## Defences

- Start from a strict, nonce-based policy and set `object-src 'none'`, `base-uri 'none'`, `frame-ancestors`, and `form-action`.
- Generate a fresh unpredictable nonce for every response.
- Roll out in report-only mode, fix the violations, then enforce.
- Keep encoding output properly. CSP is a second layer.

## Practical exercises

1. Open a big site you use and read its CSP in DevTools. Which directives does it set?
2. Add a CSP in report-only mode to a small test app and watch the violations.
3. Take an inline script in your own app and make it run through a nonce.

## Revision questions

1. What problem does CSP solve and what problem does it not solve?
2. Why does `'unsafe-inline'` weaken the policy so much?
3. How does a nonce work?
4. What is report-only mode for?
5. Which directives control framing and form targets?
