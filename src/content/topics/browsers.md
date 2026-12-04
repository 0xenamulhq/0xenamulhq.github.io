---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "Browsers",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 125,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "browser-security-model",
    "http",
    "javascript",
    "dom"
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
      "title": "MDN: How the web works",
      "url": "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/How_the_Web_works",
      "kind": "official"
    },
    {
      "title": "MDN: Populating the page: how browsers work",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work",
      "kind": "official"
    },
    {
      "title": "MDN: Web security",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
      "kind": "official"
    }
  ]
}
---
## In plain words

A browser is a program that **fetches** files from servers, **assembles** them into a page and **runs** the code in them, while keeping each website in its own box. Knowing what a browser does between typing a URL and seeing a page shows you where each attack fits.

## Definition

A web browser is a client application that requests web resources over HTTP(S), parses HTML, CSS and JavaScript, renders the result, and enforces a security model (origin isolation, cookie rules, permissions).

## Why it matters

Every web vulnerability is some mismatch between what the server thinks the browser will do and what the browser actually does. A tester who knows the browser's steps knows what to look at.

## Core concepts

- **Engine**: Blink (Chrome, Edge), Gecko (Firefox), WebKit (Safari).
- **Steps to load a page**: DNS lookup, TCP connection, TLS handshake, HTTP request, response, parse HTML to the DOM, load CSS, JavaScript, further requests, render.
- **Same-origin policy and site isolation**.
- **Developer tools**: Elements, Network, Console, Sources, Application.
- **Extensions**: privileged code that can read pages.
- **Proxy support**: browsers can route traffic through Burp for inspection.

## How it works

Typing `https://shop.example.test/` does this:

```text
1. DNS: shop.example.test -> 203.0.113.10
2. TCP + TLS handshake to port 443
3. GET / HTTP/1.1 with Host and cookies for that site
4. Response HTML -> DOM tree
5. Found <link>, <script>, <img> -> more GET requests
6. JavaScript runs, may call /api/... via fetch
7. Page is painted
```

## Worked example: tracing a page load

1. Open DevTools Network tab, tick "Preserve log", reload the page.
2. Sort by type: document, script, xhr/fetch, image. Click the first row and read the request headers and cookies.
3. Count which requests go to other origins (third-party). Each is a trust relationship.
4. Configure the browser to use Burp (proxy 127.0.0.1:8080) in an authorised lab and compare what Burp sees.

## Attack scenarios

- Malicious pages exploiting the victim's logged-in sessions.
- Malicious or over-permissioned extensions.
- Outdated browsers with known flaws.
- Phishing using lookalike domains.

## Common mistakes

- Testing with a personal browser profile full of logins.
- Ignoring third-party requests.

## Defences

- Keep browsers updated; limit extensions.
- Use a separate profile for testing.
- Use HTTPS-only mode and check the domain in the address bar.

## Practical exercises

1. Write the seven steps of a page load from memory.
2. Make a clean browser profile for lab work and set the Burp proxy.

## Revision questions

1. What happens between typing a URL and seeing the page?
2. What is a browser engine?
3. Why are third-party requests a trust issue?
4. What does DevTools Network show?
5. Why use a separate test profile?
