---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "Service workers",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 146,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "javascript",
    "https",
    "cross-site-scripting-xss",
    "browser-security-model"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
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
      "title": "MDN: Service Worker API",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
      "kind": "official"
    },
    {
      "title": "MDN: Using Service Workers",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers",
      "kind": "official"
    },
    {
      "title": "OWASP HTML5 Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

A service worker is a small script that sits **between a website and the network**, like a receptionist who answers some requests from a stored copy, handles notifications, and lets a site work offline. Because it can intercept requests for a whole site, it is powerful, and dangerous if an attacker gets one registered.

## Definition

A service worker is a JavaScript worker registered by a page that runs in the background, can intercept and modify network requests for pages in its scope, and cache responses. It requires HTTPS (except on localhost).

## Why it matters

It persists after the page is closed. A malicious service worker can read and rewrite requests and responses for its scope, which makes XSS persistent and stealthy.

## Core concepts

- **Registration**: `navigator.serviceWorker.register("/sw.js")`.
- **Scope**: the URL path the worker controls (usually its folder).
- **Fetch event**: lets the worker answer requests from cache or modify them.
- **Lifecycle**: install, activate, update.
- **Same-origin**: the script must be on the same origin as the page.
- **Cache API**: stores request/response pairs.

## How it works

```javascript
// sw.js
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request))
  );
});
```

## Worked example: inspecting a worker

1. In DevTools, Application tab, Service Workers: see registered workers, their scope and script URL.
2. Open the script and read what URLs it caches and what it does on `fetch`.
3. In Cache Storage, check that no sensitive responses (account pages, tokens) are cached.
4. If the site lets users upload JavaScript files to its own origin, an attacker could register that file as a worker: a persistent takeover. Report this as a high-risk finding.

## Attack scenarios

- Persistent XSS through a malicious worker.
- Caching personal data that remains after logout.
- Hijacking requests by controlling a worker script path.
- Abuse of push notifications for phishing.

## Common mistakes

- Caching authenticated responses.
- Hosting user-controlled JS on the same origin as the app.
- Never updating or removing old workers.

## Defences

- Serve worker scripts from fixed, trusted paths with correct content types.
- Do not cache sensitive responses; clear caches on logout.
- Block user-uploaded JavaScript on the main origin.
- Use CSP `worker-src` and keep scope narrow.

## Practical exercises

1. List the service workers registered in your browser and the sites that own them.
2. Write a minimal worker that caches one static file.

## Revision questions

1. What can a service worker intercept?
2. Why does it require HTTPS?
3. How can it make XSS persistent?
4. What is its scope?
5. Name one defence.
