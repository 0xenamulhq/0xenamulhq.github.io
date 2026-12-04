---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "HTTP",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 131,
  "prerequisites": [
    "tcp"
  ],
  "subtopics": [
    {
      "id": "request-line",
      "title": "Request line"
    },
    {
      "id": "headers",
      "title": "Headers"
    },
    {
      "id": "body",
      "title": "Body"
    }
  ],
  "alsoIn": [],
  "related": [
    "http-methods",
    "http-headers",
    "http-status-codes",
    "request-and-response-structure",
    "cookies"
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
      "title": "RFC 9110: HTTP Semantics",
      "url": "https://www.rfc-editor.org/rfc/rfc9110",
      "kind": "standard"
    },
    {
      "title": "MDN: HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
      "kind": "official"
    }
  ]
}
---
## Definition

HTTP (Hypertext Transfer Protocol) is the request and response protocol that browsers and applications use to talk to web servers and APIs. The client sends a request, the server returns a response.

## Why it matters

Every web vulnerability is expressed as an HTTP request. Reading raw requests and responses is the core skill of web security testing, and it is what you work with in Burp Suite.

## Core concepts

- **Stateless**: each request stands alone. State such as a login is carried by cookies or tokens.
- **Request**: method, path, version, headers, optional body.
- **Response**: status code, headers, optional body.
- **Methods**: GET reads, POST submits, PUT and PATCH change, DELETE removes, HEAD returns headers only, OPTIONS describes what is allowed.
- **Headers**: metadata such as `Host`, `Content-Type`, `Cookie`, `Authorization`.
- **HTTPS**: HTTP carried inside TLS, giving encryption and server authentication.

## How it works

A raw request and response look like this:

```http
POST /login HTTP/1.1
Host: shop.example.test
Content-Type: application/x-www-form-urlencoded
Content-Length: 29

username=alice&password=lab123
```

```http
HTTP/1.1 302 Found
Location: /account
Set-Cookie: session=Zq3...; HttpOnly; Secure; SameSite=Lax
Content-Length: 0
```

The browser sends the request, the server runs application code and replies. Status codes group by first digit: 2xx success, 3xx redirect, 4xx client error, 5xx server error. HTTP/2 and HTTP/3 change how messages are carried on the wire but keep the same meaning for methods, headers and status codes.

## Attack scenarios

- **Changing parameters, headers or methods** to reach behaviour the interface hides (for example access control flaws).
- **Header-based issues** such as trusting `Host` or `X-Forwarded-For`.
- **Parsing differences** between a proxy and a back end can cause request smuggling.
- **Information in responses**: verbose errors, server banners and internal addresses.

## Defences

- Validate and authorise every request on the server, whatever the interface allows.
- Send security headers (Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options).
- Use HTTPS everywhere and keep proxy and back-end parsing consistent.
- Return generic error messages to clients and log details on the server.

## Practical exercises

1. Run `curl -i https://example.test/` against a site you own and label every header.
2. In your own lab, intercept a login in Burp Proxy and resend it from Repeater with a changed parameter.

## Revision questions

1. Why is HTTP called stateless, and how do applications keep a user logged in?
2. What is the difference between a 301 and a 302?
3. Which headers would you check first on an unfamiliar application, and why?
