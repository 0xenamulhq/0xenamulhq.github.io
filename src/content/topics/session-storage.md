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
    "sessions"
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
      "title": "MDN: Window.sessionStorage",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage",
      "kind": "official"
    },
    {
      "title": "MDN: Web Storage API",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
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

`sessionStorage` is localStorage's short-lived sibling. It works the same way (a key/value notebook for the site), but each **browser tab** gets its own copy, and it is deleted when the tab closes.

## Definition

sessionStorage is a Web Storage API that keeps key/value strings per origin **and per tab**, cleared when the tab or window is closed.

## Why it matters

It is used for temporary state (form drafts, step of a wizard). It shares the main weakness of localStorage: any script on the page, including injected XSS, can read it.

## Core concepts

- **Scope**: one origin and one tab. A new tab starts empty (except when opened by script from the same origin).
- **Lifetime**: until the tab closes (survives a page reload).
- **API** identical to localStorage.
- **No automatic HTTP sending.**
- **Not shared** across tabs, so it is slightly less exposed than localStorage, but not safe against XSS.

## How it works

```javascript
sessionStorage.setItem("checkoutStep", "2");
// reload: still "2". Close the tab: gone.
```

## Worked example: DevTools check

1. Open a site, log in, then Application tab, Session Storage.
2. Find any keys; open the site in a second tab and compare. The second tab will not have them.
3. If you find an auth token, note that XSS in the page can read it.

## Attack scenarios

- Token or data theft via XSS.
- Tampering with the stored step in a multi-step flow, to skip validation (a business logic bug).
- Data lingering on shared computers until the tab closes.

## Common mistakes

- Storing sensitive tokens because "it clears itself".
- Trusting a stored value to decide access.

## Defences

- Same as localStorage: avoid secrets, validate on the server, use `HttpOnly` cookies for sessions, prevent XSS.

## Practical exercises

1. Compare local and session storage behaviour with two tabs on a test page.
2. Change a stored "step" value in a practice app and see if the server rechecks it.

## Revision questions

1. What is the difference between sessionStorage and localStorage?
2. When is it cleared?
3. Is it safe from XSS?
4. Why should step progress be checked on the server?
5. Name a safer place for sessions.
