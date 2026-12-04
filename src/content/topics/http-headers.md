---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "HTTP headers",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 134,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http",
    "request-and-response-structure",
    "cookies",
    "csp",
    "cors",
    "host-header-attacks"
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
      "title": "MDN: HTTP headers",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers",
      "kind": "official"
    },
    {
      "title": "RFC 9110: HTTP Semantics",
      "url": "https://www.rfc-editor.org/rfc/rfc9110",
      "kind": "standard"
    },
    {
      "title": "OWASP Secure Headers Project",
      "url": "https://owasp.org/www-project-secure-headers/",
      "kind": "official"
    }
  ]
}
---
## In plain words

Headers are the **labels on the envelope**. The body is the letter itself. Headers tell the other side who is writing, what language and format the letter uses, what to remember for next time, and what the browser is or is not allowed to do with the answer. They are small, boring-looking lines, and many security features are just a header.

## Definition

An HTTP header is a `Name: value` line in a request or response. Names are not case sensitive. Headers carry metadata about the message, the client, the server, caching, cookies, content and browser security policy.

## Why it matters

- Headers carry **secrets and identity**: `Cookie` and `Authorization` are headers.
- Headers switch on **browser protections**: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options` and `Set-Cookie` flags are how a site tells the browser to defend the user.
- Headers are **user-controlled input**. Anything the client sends, including `Host`, `Referer`, `User-Agent` and `X-Forwarded-For`, can be forged.

## Core concepts

**Common request headers**

- `Host`: which site on the server.
- `Cookie`: cookies the browser stored for this site.
- `Authorization`: credentials such as `Bearer <token>`.
- `Content-Type` and `Content-Length`: format and size of the body.
- `Origin` and `Referer`: where the request came from (used by CORS and CSRF checks).
- `X-Forwarded-For`: the client address as reported by a proxy. Easy to fake if the app trusts it blindly.

**Common response headers**

- `Set-Cookie`: stores a cookie in the browser.
- `Location`: where a redirect goes.
- `Content-Type`: what the body is, for example `text/html; charset=utf-8`.
- `Cache-Control`: whether and how long a response may be cached.
- `Server` and `X-Powered-By`: software names that help an attacker fingerprint the stack.

**Security response headers**

| Header | What it does |
|---|---|
| `Content-Security-Policy` | Limits where scripts, images and frames may load from, to reduce XSS impact |
| `Strict-Transport-Security` | Tells the browser to use HTTPS only for this site |
| `X-Content-Type-Options: nosniff` | Stops the browser guessing a different content type |
| `X-Frame-Options` / CSP `frame-ancestors` | Blocks other sites from framing your page (clickjacking) |
| `Referrer-Policy` | Controls how much of the address is sent in `Referer` |
| `Permissions-Policy` | Turns off browser features such as camera or geolocation |

## How it works

```http
GET /account HTTP/1.1
Host: shop.example.test
Cookie: session=7f3a9c
Accept-Language: en
```

```http
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: no-store
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
Set-Cookie: theme=dark; Path=/; SameSite=Lax
```

`Cache-Control: no-store` stops a shared cache keeping a private page. `nosniff` stops the browser treating an uploaded text file as a script.

## Worked example: trusting `X-Forwarded-For`

An admin page allows only the office network:

```text
if request.headers["X-Forwarded-For"] == "203.0.113.10": show admin
```

The developer assumed only their load balancer sets that header. An attacker simply sends it:

```bash
curl -i https://app.example.test/admin -H 'X-Forwarded-For: 203.0.113.10'
```

The check passes. The lesson: a header is trustworthy only if every request must pass through a component you control that **overwrites** it. The fix is to use the real connection address, or to configure the app to trust the header only from the known proxy.

## Attack scenarios

- **Header spoofing**: forged `X-Forwarded-For`, `X-Forwarded-Host` or `X-Original-URL` to bypass IP rules or routing.
- **Host header attacks**: poisoning password reset links or cache entries (see host header attacks).
- **Missing security headers**: no CSP or `frame-ancestors` makes XSS and clickjacking easier.
- **Information leaks**: `Server: Apache/2.4.x` and `X-Powered-By` reveal versions.
- **Header injection**: user input containing line breaks added into a response header.

## Common mistakes

- Treating a response header as a security control that works even though no browser enforces it for that purpose.
- Setting a very long CSP once and never testing it.
- Copying user input into a header without removing newlines.

## Defences

- Add the security headers above to every response, and test them with the browser console.
- Remove or generalise version-revealing headers.
- Ignore client-supplied forwarding headers unless they come from your own proxy.
- Reject header values that contain `\r` or `\n`.

## Practical exercises

1. Run `curl -I https://example.com` and list every header. Which are security headers?
2. Open your own portfolio in the browser Network tab. Which security headers does it send, and which are missing?
3. In a lab, send a request with a forged `X-Forwarded-For` and see whether the application changes behaviour.

## Revision questions

1. Which two request headers can carry login credentials?
2. What does `X-Content-Type-Options: nosniff` prevent?
3. Why can `X-Forwarded-For` not be trusted by default?
4. Which header tells the browser to use HTTPS only?
5. Name three headers that leak information about the server software.
