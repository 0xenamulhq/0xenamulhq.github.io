---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Injection and client-side flaws",
  "title": "Cross-Site Request Forgery",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 157,
  "prerequisites": [
    "cookies",
    "same-origin-policy"
  ],
  "subtopics": [
    {
      "id": "anti-csrf-tokens",
      "title": "Anti-CSRF tokens"
    },
    {
      "id": "samesite-cookies",
      "title": "SameSite cookies"
    },
    {
      "id": "origin-and-referer-checks",
      "title": "Origin and Referer checks"
    }
  ],
  "alsoIn": [],
  "related": [
    "cookies",
    "same-origin-policy",
    "sessions",
    "cors"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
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
      "title": "PortSwigger: CSRF",
      "url": "https://portswigger.net/web-security/csrf",
      "kind": "tutorial"
    },
    {
      "title": "OWASP CSRF Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-352: Cross-Site Request Forgery",
      "url": "https://cwe.mitre.org/data/definitions/352.html",
      "kind": "standard"
    }
  ]
}
---
## Definition

Cross-site request forgery (CSRF) makes a logged-in user's browser send a state-changing request to a site without the user meaning to, because the browser attaches the user's cookies automatically.

## Why it matters

The victim does not have to be fooled into typing anything. Visiting a malicious page may be enough to change an email address, transfer funds or alter settings.

## Core concepts

- **Ambient authority**: the browser sends cookies with every request to the site, whoever started it.
- **Conditions**: a state-changing action, cookie-based authentication, and no request parameter the attacker cannot predict.
- **Anti-CSRF token**: a secret per session or request that must be echoed in the request.
- **SameSite cookies**: stop the browser sending the cookie on many cross-site requests.
- **Safe methods** (GET) should never change state.

## How it works

The victim site has an endpoint that changes an email address:

```http
POST /account/email HTTP/1.1
Host: shop.example.test
Cookie: session=...
Content-Type: application/x-www-form-urlencoded

email=new@example.test
```

If the request has no token the attacker cannot guess, a page on another origin can submit a form to that URL. The browser includes the cookie, and the server sees a valid session performing the action.

## Attack scenarios

- Changing email or password-reset details, then taking over the account.
- Triggering payments or settings changes.
- Using a CSRF-able admin action to create a new administrator.
- Login CSRF: forcing the victim to log in as the attacker.

## Defences

- Anti-CSRF tokens on every state-changing request, validated on the server.
- `SameSite=Lax` or `Strict` on session cookies.
- Check the `Origin` or `Referer` header as an additional layer.
- Require re-authentication for sensitive actions.
- Never change state on GET.

## Practical exercises

1. Do the PortSwigger CSRF labs, noting which defence each lab is missing.
2. In a lab app, remove the token from a request and see whether the server still accepts it.

## Revision questions

1. Why does CSRF work even though the attacker cannot read the response?
2. What does SameSite=Lax block, and what does it still allow?
3. Why is an anti-CSRF token ineffective if the site has XSS?
