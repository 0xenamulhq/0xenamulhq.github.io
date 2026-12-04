---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Browser security model",
  "title": "Browser security model",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 153,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "same-origin-policy",
    "cors",
    "csp",
    "cookies",
    "clickjacking"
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
      "title": "MDN: Same-origin policy",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy",
      "kind": "official"
    },
    {
      "title": "MDN: Web security",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
      "kind": "official"
    },
    {
      "title": "PortSwigger: CORS",
      "url": "https://portswigger.net/web-security/cors",
      "kind": "tutorial"
    }
  ]
}
---
## In plain words

Your browser runs code from many websites at the same time: your bank in one tab, a random blog in another. The browser security model is the set of **walls** that stops the blog's code from reading your bank's pages and data. Most web attacks are attempts to get around a wall or to trick the browser into building a door.

## Definition

The browser security model is the collection of rules that isolate web content by **origin** (scheme + host + port) and control what each page may read, send, embed or run. It includes the same-origin policy, cookie rules, CORS, CSP, framing rules, sandboxing and permission prompts.

## Why it matters

Understanding the walls tells you where bugs live. XSS lets code run **inside** the wall. CSRF abuses a request the browser sends **across** the wall. CORS misconfiguration removes a wall on purpose. Clickjacking exploits framing.

## Core concepts

- **Origin**: `https://shop.example.test:443`. Different scheme, host or port means a different origin.
- **Same-origin policy (SOP)**: a page can freely **send** many cross-origin requests, but it cannot **read** the responses.
- **Cookies are attached by site**: the browser sends cookies with requests to a domain regardless of which page triggered them, unless `SameSite` limits it.
- **CORS**: a server's way to allow chosen origins to read its responses.
- **CSP**: the server limits what the page may load and run.
- **Frames and sandbox**: pages can be framed unless forbidden, and an iframe `sandbox` restricts its power.
- **Secure contexts**: sensitive APIs work only over HTTPS.
- **Site isolation**: modern browsers put different sites in different processes.

## How it works

Page on `https://evil.test` runs:

```javascript
fetch("https://bank.example.test/api/balance", {credentials: "include"})
  .then(r => r.text())      // blocked by SOP: evil.test may not read this response
```

The request **may still be sent** with the bank's cookies. SOP blocks reading the answer, not sending the request. That is why state-changing endpoints need CSRF protection even though SOP exists.

## Worked example: which wall applies?

| Question | Wall that decides |
|---|---|
| Can evil.test read the JSON from bank.example.test? | SOP, unless CORS allows it |
| Is the session cookie sent on a cross-site POST? | `SameSite` attribute |
| Can an injected script run on the bank page? | CSP |
| Can the bank page be put in an invisible frame? | `frame-ancestors` / `X-Frame-Options` |
| Can JavaScript read the session cookie? | `HttpOnly` |

When you meet a new bug report, ask "which wall failed?" That tells you the cause and the fix.

## Attack scenarios

- XSS: the attacker's script runs in the victim origin and so is on the inside.
- CSRF: the browser attaches cookies to a forged request.
- CORS reflecting any `Origin` with credentials allowed.
- Clickjacking through framing.
- `postMessage` handlers that do not check `event.origin`.

## Common mistakes

- Thinking SOP stops requests from being sent.
- Using `Access-Control-Allow-Origin: *` with sensitive data, or reflecting the `Origin` blindly.
- Treating cookies, localStorage and sessionStorage the same.

## Defences

- Layer them: output encoding, CSP, `HttpOnly` and `SameSite` cookies, anti-CSRF tokens, `frame-ancestors`, a strict CORS allow-list.
- Validate `origin` in every `postMessage` handler.

## Practical exercises

1. Draw a diagram of two tabs (bank and blog) and mark every wall between them.
2. In DevTools console on one site, try a `fetch` to another site and read the CORS error.
3. List for each of XSS, CSRF, CORS and clickjacking which wall it attacks.

## Revision questions

1. What three parts make an origin?
2. What does SOP block and what does it not block?
3. Why does CSRF still work when SOP exists?
4. How is XSS different from a CORS problem?
5. Which cookie flag stops JavaScript reading a cookie?
