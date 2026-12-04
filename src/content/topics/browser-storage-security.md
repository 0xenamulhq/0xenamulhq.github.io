---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Browser storage security",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 165,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "local-storage",
    "session-storage",
    "cookies",
    "cross-site-scripting-xss"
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
      "title": "OWASP HTML5 Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "MDN: Using HTTP cookies",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies",
      "kind": "official"
    },
    {
      "title": "MDN: Storage quotas and eviction",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria",
      "kind": "official"
    }
  ]
}
---
## In plain words

Browsers offer several places to keep data: cookies, localStorage, sessionStorage, IndexedDB and the Cache API. Choosing the wrong place for a secret is a common design mistake. This topic is the decision guide: what goes where, and what each place can and cannot defend against.

## Definition

Browser storage security is the practice of selecting and configuring client-side storage mechanisms so sensitive data is protected from theft, tampering and unwanted exposure.

## Why it matters

Whatever is stored in the browser can be read by the user, by malware on the device and, for script-readable storage, by any script on the page. Poor choices lead directly to account takeover.

## Core concepts

| Place | Readable by JS | Sent with requests | Lifetime | Notes |
|---|---|---|---|---|
| Cookie (`HttpOnly`) | No | Yes, automatically | Set by server | Best for session IDs |
| Cookie (normal) | Yes | Yes | Set by server | Use `Secure`, `SameSite` |
| localStorage | Yes | No | Until cleared | Avoid secrets |
| sessionStorage | Yes | No | Tab | Avoid secrets |
| IndexedDB | Yes | No | Until cleared | Larger structured data |

- **Cookie flags**: `HttpOnly` (hidden from JS), `Secure` (HTTPS only), `SameSite` (limits cross-site sending).
- **Shared origins**: all apps on one origin share storage.
- **Never trust stored data**: the user can edit it.

## How it works

```http
Set-Cookie: sid=9f1c...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600
```

The browser sends `sid` with each request but JavaScript cannot read it, so XSS cannot copy it directly (though XSS can still make requests as the user).

## Worked example: a quick audit

1. In DevTools Application, list cookies, localStorage, sessionStorage and IndexedDB for the target.
2. For each item classify: session secret, token, personal data, UI preference.
3. Flag: tokens in script-readable storage, cookies without `HttpOnly` or `Secure`, personal data stored long-term.
4. Recommend the move, for example "move the JWT from localStorage to an `HttpOnly` `SameSite=Lax` cookie".

## Attack scenarios

- Token theft from localStorage via XSS.
- CSRF when cookies lack `SameSite`.
- Cookie theft on HTTP when `Secure` is missing.
- Data left on shared computers.

## Common mistakes

- Thinking `HttpOnly` stops all XSS damage.
- Putting everything in localStorage.
- Forgetting to clear storage on logout.

## Defences

- Session IDs in `HttpOnly`, `Secure`, `SameSite` cookies.
- Keep client-side data minimal and non-sensitive.
- Clear storage on logout; use short lifetimes.
- Prevent XSS with encoding and CSP.

## Practical exercises

1. Audit storage on one site you are allowed to test and write recommendations.
2. Fill the table above from memory.

## Revision questions

1. Which storage can JavaScript not read?
2. What do `Secure` and `SameSite` do?
3. Why is localStorage poor for tokens?
4. Does `HttpOnly` fully stop XSS impact?
5. What should happen to storage on logout?
