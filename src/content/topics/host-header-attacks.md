---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Server-side flaws",
  "title": "Host header attacks",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 180,
  "prerequisites": [
    "http-headers"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "password-reset-vulnerabilities",
    "web-cache-poisoning",
    "http-headers",
    "server-side-request-forgery"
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
      "title": "PortSwigger: HTTP Host header attacks",
      "url": "https://portswigger.net/web-security/host-header",
      "kind": "tutorial"
    },
    {
      "title": "MDN: Host header",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Host",
      "kind": "official"
    },
    {
      "title": "CWE-20: Improper Input Validation",
      "url": "https://cwe.mitre.org/data/definitions/20.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

When many websites share one server, the `Host` header is the name on the envelope: "this letter is for shop.example.test". If your code trusts that name without checking, a stranger can write any name on the envelope and make your code behave as if it were deployed somewhere else.

## Definition

Host header attacks exploit applications that use the `Host` header (or related headers like `X-Forwarded-Host`) in logic without validating it against a list of known domains.

## Why it matters

The header controls links in emails, redirects, cache keys, routing and access rules. Misuse leads to account takeover (reset links), cache poisoning, SSRF and access to internal virtual hosts.

## Core concepts

- **Virtual hosting**: one IP serves many domains, chosen by `Host`.
- **Override headers**: `X-Forwarded-Host`, `X-Host`, `Forwarded` may replace the host.
- **Absolute URL in request line**: `GET https://other.test/ HTTP/1.1` can confuse routing.
- **Duplicate Host headers** and indented headers parsed differently by two servers.
- **Routing-based SSRF**: a proxy uses the `Host` value to decide where to send the request.

## How it works

```http
GET /reset-password HTTP/1.1
Host: attacker.test
```

If the application builds an email link with `"https://" + request.headers["Host"]`, the link goes to the attacker. (The same flaw as in the password reset topic.)

## Worked example: a checklist

In Burp Repeater against a lab:

1. Change `Host` to `invalid.test`. If the response is a normal page, the app ignores the value. If it errors or reflects the value, note it.
2. Add `X-Forwarded-Host: test.invalid`. If it appears in links or scripts, it is trusted.
3. Send an absolute URL in the request line with a different `Host`. Compare behaviour.
4. Try `Host: 127.0.0.1` or `localhost` to see if an internal admin site is reachable.
5. Report each reflection with the exact request.

## Attack scenarios

- Poisoned password reset links.
- Web cache poisoning using the host override header.
- Accessing internal-only virtual hosts.
- Routing-based SSRF reaching internal services.
- Bypassing authentication that checks "is this request from localhost".

## Common mistakes

- Building URLs from request headers.
- Trusting override headers from the internet.
- Leaving a default virtual host that serves an internal app.

## Defences

- Configure the site's canonical host in settings and use it for all generated links.
- Validate `Host` against an allow-list; reject everything else.
- Strip or ignore `X-Forwarded-Host` unless set by your own proxy.
- Do not serve internal apps on the same listener as public ones.

## Practical exercises

1. Do the PortSwigger lab "Basic password reset poisoning".
2. Check which headers your own app reflects when you change `Host`.

## Revision questions

1. What does the Host header do?
2. Why are `X-Forwarded-Host` style headers risky?
3. How does this relate to password reset?
4. What is routing-based SSRF?
5. What is the main fix?
