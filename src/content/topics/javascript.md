---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "JavaScript",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 128,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "dom",
    "dom-based-vulnerabilities",
    "cross-site-scripting-xss",
    "prototype-pollution"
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
      "title": "MDN: JavaScript Guide",
      "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
      "kind": "official"
    },
    {
      "title": "MDN: Web security",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
      "kind": "official"
    },
    {
      "title": "OWASP DOM based XSS Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## In plain words

HTML is the skeleton of a page, CSS the clothes, and JavaScript the **muscles**: it reacts to clicks, loads data and changes the page. It runs inside your browser, which is why you can read and change it, and why attackers love finding ways to run their own.

## Definition

JavaScript is the programming language of the web. It runs in browsers (and on servers with Node.js) and can read and modify the page (the DOM), send network requests, and use browser APIs, within the browser's security rules.

## Why it matters

Every client-side attack (XSS, DOM-based bugs, token theft) is about getting attacker JavaScript to run or abusing the application's own. Reading JavaScript is also a core recon skill: it reveals hidden endpoints, API keys and logic.

## Core concepts

- **Variables and functions**: `const`, `let`, arrow functions.
- **Events**: `onclick`, `addEventListener`.
- **`fetch`**: sends HTTP requests from the page.
- **Same-origin rules**: scripts act with the page's origin; they can read its cookies unless `HttpOnly`.
- **Dangerous functions**: `eval`, `innerHTML`, `document.write`, `new Function`.
- **Bundles and source maps**: minified files and `.map` files that reveal original code.

## How it works

```html
<button id="btn">Load</button>
<div id="out"></div>
<script>
  document.getElementById("btn").addEventListener("click", async () => {
    const res = await fetch("/api/me");           // sends cookies for this site
    const user = await res.json();
    document.getElementById("out").textContent = user.name;   // safe sink
  });
</script>
```

## Worked example: recon from JavaScript

1. Open DevTools, Sources tab, and look at the page's scripts.
2. Search for `fetch(`, `/api/`, `token`, `admin`, `apiKey`.
3. Note each endpoint and method; test them in Burp Repeater (authorised targets only).
4. Check for `.js.map` files that expose original source. Note any secrets left in the code.

## Attack scenarios

- XSS: attacker script runs in the victim's origin.
- Stealing tokens from `localStorage` (not protected by HttpOnly).
- Hidden admin endpoints found in client code.
- Malicious third-party scripts (supply chain).

## Common mistakes

- Keeping secrets in client code.
- Using `eval` and `innerHTML` with input.
- Loading third-party scripts without integrity checks.

## Defences

- Never put secrets in front-end code.
- Use safe DOM APIs, CSP and Subresource Integrity for third-party scripts.
- Keep dependencies updated and audited.

## Practical exercises

1. Write a page that fetches JSON and shows it with `textContent`.
2. Pick a site you are allowed to test, list its API endpoints from the JavaScript.

## Revision questions

1. What can JavaScript do in a page?
2. Why is `eval` risky?
3. How does JavaScript help in recon?
4. What does `HttpOnly` stop?
5. What is Subresource Integrity?
