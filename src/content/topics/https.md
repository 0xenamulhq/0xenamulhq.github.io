---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "HTTPS",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 132,
  "prerequisites": [
    "http",
    "tls"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "tls",
    "cookies",
    "http",
    "http-headers",
    "web-cache-poisoning"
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
      "title": "MDN: Strict-Transport-Security",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security",
      "kind": "official"
    },
    {
      "title": "OWASP HSTS Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Strict_Transport_Security_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "RFC 9110: HTTP Semantics (https scheme)",
      "url": "https://www.rfc-editor.org/rfc/rfc9110",
      "kind": "standard"
    }
  ]
}
---
## In plain words

HTTPS is just **HTTP inside a TLS envelope**. The requests and responses look the same, but nobody on the way can read or change them. The padlock means the connection to that domain is private, not that the site is honest.

## Definition

HTTPS is the HTTP protocol carried over TLS, normally on port 443. It protects the request line, headers, cookies and body in transit. It does not hide which host you connect to (the domain appears in DNS and in the TLS handshake) and does not make the site's code secure.

## Why it matters

Cookies and logins sent over HTTP can be stolen on shared networks. Browsers also restrict powerful features (geolocation, service workers) to HTTPS. A site that is partly HTTP undoes the benefit.

## Core concepts

- **HSTS** (`Strict-Transport-Security`): tells the browser "only use HTTPS for this domain for the next N seconds".
- **Secure cookie flag**: the cookie is sent only over HTTPS.
- **Mixed content**: HTTP resources loaded into an HTTPS page. Browsers block active mixed content such as scripts.
- **Redirect**: `301` from `http://` to `https://`.
- **Preload list**: a list built into browsers so even the first visit is HTTPS.

## How it works

```http
GET / HTTP/1.1
Host: shop.example.test
```

```http
HTTP/1.1 301 Moved Permanently
Location: https://shop.example.test/
```

```http
HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000; includeSubDomains
Set-Cookie: session=abc123; Secure; HttpOnly; SameSite=Lax
```

After this, the browser upgrades every future request to that domain to HTTPS by itself for a year.

## Worked example: the first-request gap

A user types `shop.example.test` without `https://`. The browser first tries HTTP. An attacker on the same Wi-Fi answers that first request and keeps the user on HTTP (SSL stripping). The padlock never appears, and the attacker reads the login.

HSTS closes the gap after the first visit. HSTS preload closes it from the very first. A tester's check:

```bash
curl -sI http://shop.example.test | head -5      # does it redirect to https?
curl -sI https://shop.example.test | grep -i strict-transport-security
```

Report: missing HSTS, or `max-age` too small, or cookies without `Secure`.

## Attack scenarios

- SSL stripping on the first request.
- Cookies without `Secure` sent over a leftover HTTP link.
- Mixed content that lets an attacker swap a script.
- Phishing pages that also have a padlock (HTTPS shows encryption, not trust).

## Common mistakes

- Thinking the padlock means a safe site.
- Setting HSTS on the main domain but not subdomains that share cookies.
- Putting `includeSubDomains` on before checking that every subdomain supports HTTPS.

## Defences

- Serve everything over HTTPS and redirect HTTP.
- Send HSTS with a long `max-age`, and consider preload when ready.
- Mark session cookies `Secure`.
- Fix mixed content, and use `upgrade-insecure-requests` in CSP while migrating.

## Practical exercises

1. Check HSTS on five sites with `curl -sI`.
2. Find a cookie on a site you use and check its `Secure` flag in DevTools.
3. Explain in two sentences why a phishing site can still show a padlock.

## Revision questions

1. What is the difference between HTTP and HTTPS?
2. What problem does HSTS solve?
3. What is mixed content?
4. What does the `Secure` cookie flag do?
5. Does the padlock prove the site is trustworthy? Why or why not?
