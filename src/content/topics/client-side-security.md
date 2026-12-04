---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Client-side security",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 162,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "browser-security-model",
    "javascript",
    "dom-based-vulnerabilities",
    "csp"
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
      "title": "MDN: Web security",
      "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
      "kind": "official"
    },
    {
      "title": "OWASP Top 10 Client-Side Security Risks",
      "url": "https://owasp.org/www-project-top-10-client-side-security-risks/",
      "kind": "official"
    },
    {
      "title": "OWASP Web Security Testing Guide: Client-side testing",
      "url": "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/11-Client-side_Testing/",
      "kind": "official"
    }
  ]
}
---
## In plain words

Everything that runs in the user's browser is in the **user's** hands. They can read it, change it and bypass it. Client-side security is knowing what the browser can and cannot be trusted with, and defending the code and data that run there.

## Definition

Client-side security covers the security of code and data executed or stored in the browser: JavaScript, the DOM, browser storage, third-party scripts and the controls that restrict them (CSP, SRI, cookie flags).

## Why it matters

Front-end validation, hidden fields and disabled buttons are convenience, not security. Many serious bugs are client-side: XSS, token theft, tampered requests, compromised third-party scripts.

## Core concepts

- **Golden rule**: never trust the client; enforce rules on the server.
- **Client-side controls** are bypassable (validation, `disabled`, hidden fields, JavaScript checks).
- **Third-party scripts** run with the full power of your origin (analytics, chat widgets, ad code).
- **Subresource Integrity (SRI)**: a hash on a script tag so a changed file will not run.
- **CSP, Trusted Types**: limit what can run.
- **Secrets in the front end**: API keys and credentials in JavaScript are public.

## How it works

```html
<script src="https://cdn.example.test/lib.js"
        integrity="sha384-BASE64HASH" crossorigin="anonymous"></script>
```

If the CDN file is changed, the hash no longer matches and the browser refuses to run it.

## Worked example: bypassing a client-side rule

A form has `<select>` limiting a discount to 10 or 20. The request sends `discount=20`.

1. Intercept in Burp and change it to `discount=90`.
2. If the server applies it, the control existed only in the page. Report as broken server-side validation with the changed request.

Fix: the server defines valid discounts and rejects anything else.

## Attack scenarios

- Bypassing front-end validation.
- Compromised third-party script stealing form data (skimming).
- Secrets exposed in JavaScript bundles and source maps.
- Tampering with client-side state and prices.

## Common mistakes

- Relying on JavaScript checks.
- Embedding API keys in the front end.
- Adding third-party scripts without review.

## Defences

- Validate and authorise on the server for every request.
- Minimise and pin third-party scripts, use SRI and CSP.
- Keep secrets out of front-end code and source maps.
- Review dependencies regularly.

## Practical exercises

1. Pick a form and list every client-side rule; test each one by bypassing it in Burp (authorised target).
2. Search a JavaScript bundle for `key`, `secret`, `token`.

## Revision questions

1. Why is client-side validation not security?
2. What is SRI?
3. Why are third-party scripts risky?
4. Where must rules be enforced?
5. Why should API keys not be in front-end code?
