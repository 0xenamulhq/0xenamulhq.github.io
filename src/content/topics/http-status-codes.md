---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "HTTP status codes",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 135,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http",
    "request-and-response-structure",
    "broken-access-control",
    "open-redirects"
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
      "title": "MDN: HTTP response status codes",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
      "kind": "official"
    },
    {
      "title": "RFC 9110: HTTP Semantics",
      "url": "https://www.rfc-editor.org/rfc/rfc9110",
      "kind": "standard"
    }
  ]
}
---
## In plain words

The status code is the server's **one-number answer** to your request. It is like a traffic light: green (`2xx`, it worked), a detour sign (`3xx`, go somewhere else), red for your mistake (`4xx`) and red for the server's mistake (`5xx`). A tester reads these numbers all day, because the small differences between them reveal how the application thinks.

## Definition

A status code is a three-digit number in the first line of a response. The first digit gives the class. The text after it (the reason phrase) is only for humans.

## Why it matters

- The same action can return different codes depending on whether a user exists, whether a file exists or whether you are allowed to see it. Those differences leak information.
- Redirect codes carry the address a browser will follow, which is where open redirect and SSRF bugs appear.
- `5xx` errors often mean unhandled input, a good place to look for injection.

## Core concepts

| Class | Meaning | Codes you will see most |
|---|---|---|
| `1xx` | Informational | `100 Continue`, `101 Switching Protocols` (WebSockets) |
| `2xx` | Success | `200 OK`, `201 Created`, `204 No Content` |
| `3xx` | Redirect | `301 Moved Permanently`, `302 Found`, `304 Not Modified`, `307`/`308` keep the method |
| `4xx` | Client error | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `405 Method Not Allowed`, `429 Too Many Requests` |
| `5xx` | Server error | `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable` |

Two codes that people mix up:

- `401` means "I do not know who you are" (not logged in, or bad credentials).
- `403` means "I know who you are and you may not do this".

## How it works

```http
HTTP/1.1 403 Forbidden
Content-Type: text/html
Content-Length: 120
```

The browser shows the error page. A script or tool reads the code instead of the page to decide what to do next.

## Worked example: reading differences

A tester probes three addresses as a normal user:

```text
GET /api/users/10   -> 200 OK            (my own account)
GET /api/users/11   -> 403 Forbidden     (exists, but not mine)
GET /api/users/9999 -> 404 Not Found     (does not exist)
```

The differences already tell a story. `403` versus `404` confirms which IDs exist, so an attacker can list valid accounts by walking the numbers. A safer application returns the **same** answer for "not yours" and "does not exist", for example `404` for both. The code also shows that access control is working on `/11`. If it had returned `200` with someone else's data, that would be an IDOR.

Another example with logins:

```text
POST /login  (unknown user)   -> 200 "Invalid username"
POST /login  (wrong password) -> 200 "Invalid password"
```

Different messages let an attacker discover which usernames exist. A good application returns one generic answer for both.

## Attack scenarios

- **User and object enumeration** through different codes or messages for "exists" and "not allowed".
- **Open redirect** abuse of `Location` on a `3xx` response.
- **Information leaks** in `500` pages: stack traces, file paths, SQL errors.
- **Rate-limit evasion** noticed only because `429` appears on one path but not another.
- **Forced browsing**: `403` on `/admin` shows it exists, even if you cannot enter.

## Common mistakes

- Returning `200 OK` with an error message in the body, which hides failures from tools and monitoring.
- Using `401` and `403` the wrong way round.
- Showing detailed errors in production.

## Defences

- Return generic errors to users and log the detail on the server.
- Give the same response for "not found" and "not allowed" when existence itself is sensitive.
- Use correct codes so monitoring and clients can rely on them.
- Rate-limit and return `429` consistently.

## Practical exercises

1. Run `curl -i https://example.com/does-not-exist` and read the code. Then try `-L` on a redirecting address and watch the chain of `3xx`.
2. In a lab app you own, compare the responses for a real user and a fake user on the login form.
3. Write down which code you would return for "not logged in", "logged in but not allowed" and "no such object".

## Revision questions

1. What is the difference between `401` and `403`?
2. Which `3xx` codes keep the original method?
3. Why can returning `403` for existing objects and `404` for others leak information?
4. What does a `500` response often tell a tester?
5. Why is `200 OK` with an error message in the body a poor design?
