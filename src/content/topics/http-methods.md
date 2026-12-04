---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "HTTP",
  "title": "HTTP methods",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 133,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http",
    "request-and-response-structure",
    "cross-site-request-forgery",
    "broken-access-control"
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
      "title": "MDN: HTTP request methods",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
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

The HTTP method is the **verb** of a request. It says what the client wants to do with the thing at the address: read it, create it, replace it, or remove it. Servers and browsers agree on what each verb should mean, and a lot of web security is about someone using a verb in a way the application did not expect.

## Definition

An HTTP method (also called a verb) is the first word of a request. The common ones are `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` and `OPTIONS`. Each has a defined meaning and two properties that matter for design and security: whether it is **safe** and whether it is **idempotent**.

## Why it matters

- Browsers treat methods differently. A `GET` can be triggered by an image tag or a link, so it can be forged very easily. A cross-origin `POST` or `DELETE` needs more effort.
- Access control often checks the method. If a rule protects `POST /admin/users` but forgets `PUT /admin/users`, the gap is a vulnerability.
- A server that allows methods nobody needs (such as `TRACE`) widens the attack surface.

## Core concepts

| Method | Normal meaning | Safe? | Idempotent? |
|---|---|---|---|
| `GET` | Read a resource | Yes | Yes |
| `HEAD` | Like GET but headers only | Yes | Yes |
| `OPTIONS` | Ask what is allowed (used by CORS preflight) | Yes | Yes |
| `POST` | Create something or run an action | No | No |
| `PUT` | Replace a resource completely | No | Yes |
| `PATCH` | Change part of a resource | No | No (not guaranteed) |
| `DELETE` | Remove a resource | No | Yes |

- **Safe** means it should not change anything on the server. Crawlers and link prefetchers assume `GET` is safe, which is why a delete link written as `GET /delete?id=5` is dangerous.
- **Idempotent** means doing it twice has the same effect as doing it once. Deleting the same item twice leaves the same end state. Placing an order twice does not, which is why `POST` is not idempotent and why double-click bugs create duplicate orders.
- The method is a promise by convention. The server still has to enforce what it allows.

## How it works

```http
GET /orders/42 HTTP/1.1
Host: shop.example.test
Cookie: session=abc

```

```http
PUT /orders/42 HTTP/1.1
Host: shop.example.test
Content-Type: application/json
Cookie: session=abc

{"status":"shipped","address":"12 Park Road"}
```

The first reads order 42. The second replaces it. A well-built server checks, for each of these, that the logged-in user is allowed to perform that verb on that order.

## Worked example: a missing method check

An online shop protects admin changes:

```text
POST /admin/products/7     -> 403 Forbidden for normal users
```

A tester tries the same address with other verbs using `curl`:

```bash
curl -i -X PUT   https://shop.example.test/admin/products/7 -H 'Cookie: session=user-token' -d '{"price":1}'
curl -i -X PATCH https://shop.example.test/admin/products/7 -H 'Cookie: session=user-token' -d '{"price":1}'
```

If one of these returns `200 OK`, the developer protected the verb `POST` but not the resource. The access rule was tied to the method instead of to the action. This is a classic broken access control finding, and it is only found by trying every method.

## Attack scenarios

- **Method override**: some frameworks honour headers such as `X-HTTP-Method-Override: DELETE` on a `POST`, which can bypass a rule that blocks `DELETE`.
- **Unsafe `GET`**: state-changing requests reachable by `GET` can be forged with an `<img>` tag (see CSRF).
- **Dangerous methods left on**: `TRACE` can reflect headers back, and `PUT` on a file server can allow uploading files.
- **Verb tampering**: switching `POST` to `GET` so the parameters move into the URL and skip body-based checks.

## Common mistakes

- Using `GET` for anything that changes data.
- Writing authorisation rules per method instead of per resource and action.
- Assuming a hidden form can only send `POST`. A proxy can send any verb.

## Defences

- Use `GET` only for reads, and require anti-CSRF protection on every state-changing verb.
- Enforce permissions on the action and the object, whatever the method.
- Disable methods you do not use, and answer unsupported ones with `405 Method Not Allowed` and an `Allow` header.
- Ignore method override headers unless you deliberately support them.

## Practical exercises

1. Run `curl -i -X OPTIONS https://example.com` and read the `Allow` header, if there is one.
2. In a lab application you own, find an endpoint that accepts `POST` and test what happens with `GET`, `PUT` and `DELETE`.
3. List three actions in an app you use that should never be a `GET`.

## Revision questions

1. What do "safe" and "idempotent" mean, and which methods are both?
2. Why is `GET /delete?id=5` a bad design?
3. A rule blocks `POST /admin/users` for normal users. What else would you test?
4. What is a preflight request and which method does it use?
5. Why is `PUT` idempotent but `POST` not?
