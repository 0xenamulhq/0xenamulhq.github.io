---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "Session storage",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 140,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "local-storage",
    "browser-storage-security",
    "cookies",
    "sessions",
    "session-management-vulnerabilities",
    "cross-site-scripting-xss"
  ],
  "written": true,
  "lastReviewed": "2026-12-05",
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
      "title": "OWASP: HTML5 Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
      "kind": "standard"
    },
    {
      "title": "MDN: Web storage API",
      "url": "https://developer.mozilla.org/docs/Web/API/Web_Storage_API",
      "kind": "official"
    },
    {
      "title": "PortSwigger Web Security Academy: XSS labs",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "depth": "standard"
}
---
## In plain words

Where a site keeps your session proof matters: in a cookie the browser sends automatically, or in `localStorage`/`sessionStorage` that JavaScript reads. Each place has different risks.

## Definition

Session storage here means the client-side locations used to hold session state or tokens: cookies, `localStorage`, `sessionStorage`, in-memory variables, and the server-side stores behind them.

## Why it matters

A token in `localStorage` is readable by any script on the page, so one XSS exposes it. A token in a cookie without `HttpOnly` has the same issue; with it, scripts cannot read it but CSRF becomes the question.

## Core concepts

- **Cookies**: sent automatically; can be `HttpOnly`; CSRF-relevant.
- **localStorage**: persistent, script-readable, same-origin.
- **sessionStorage**: per-tab, cleared on close, script-readable.
- **In-memory**: not persisted, lost on reload.
- **Server-side stores**: databases or caches holding session data; protect and expire them.

## How it works

1. Decide how the client proves identity.
2. Choose storage with the threat in mind (XSS vs CSRF).
3. Set flags and scope.
4. Clear client and server state on logout.

## Worked example

In DevTools, open Application → Storage on a lab app. Note where the token lives. If it is in `localStorage`, any XSS equals account takeover; if it is an `HttpOnly` cookie, XSS can still act as the user in-page but cannot exfiltrate the token itself.

## Attack scenarios

XSS plus script-readable storage gives silent token theft; shared computers and long-lived `localStorage` leave tokens behind; sensitive data kept in storage is readable by browser extensions and other scripts.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer `HttpOnly; Secure; SameSite` cookies for session tokens, keep tokens short-lived, never store secrets in web storage, add CSP to limit XSS, and clear storage on logout.

## Revision questions

- Why is `localStorage` risky for tokens?
- What does `HttpOnly` stop and not stop?
