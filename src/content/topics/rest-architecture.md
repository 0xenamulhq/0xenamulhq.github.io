---
{
  "domain": "b6-api-security",
  "subject": "API foundations",
  "title": "REST architecture",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 189,
  "prerequisites": [
    "http-methods"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "rest-apis",
    "http-methods",
    "http-status-codes",
    "json",
    "graphql",
    "api-authentication",
    "object-level-authorization"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq",
    "http"
  ],
  "tools": [
    "burp-suite",
    "browser-devtools"
  ],
  "roles": [
    "api-security-specialist",
    "web-application-penetration-tester",
    "application-security-engineer"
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
    },
    {
      "title": "OWASP REST Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

REST is a **style** for designing APIs around **things** (resources) instead of actions. Every thing gets an address, and you use the normal HTTP verbs on it: `GET` to read, `POST` to create, `PUT`/`PATCH` to change, `DELETE` to remove. Think of a library: each book has a shelf number (`/books/42`), and you can look at it, add a new one, update its record or remove it.

## Definition

REST (Representational State Transfer) is an architectural style described by Roy Fielding in 2000. A "RESTful" API exposes resources at URLs, manipulates them with standard HTTP methods, exchanges representations (usually JSON), and keeps each request **stateless**: the request itself carries everything the server needs, including credentials.

## Why it matters

Most web and mobile apps talk to a REST API behind the scenes. As a tester, the API is usually where the real data and the real bugs are: the web page is just one client of it. Understanding the conventions lets you predict endpoints you have not seen yet (if `GET /users/5` exists, try `PUT /users/5`, `DELETE /users/5` and `GET /users`).

## Core concepts

- **Resource and URI**: `/api/v1/orders/1001` names one order. `/api/v1/orders` is the collection.
- **Methods and meaning**:

| Method | Meaning | Safe? | Idempotent? |
|---|---|---|---|
| GET | read | yes | yes |
| POST | create / action | no | no |
| PUT | replace | no | yes |
| PATCH | partial update | no | not necessarily |
| DELETE | remove | no | yes |

- **Statelessness**: no server-side "conversation". A token travels with each request.
- **Status codes**: `200 OK`, `201 Created`, `204 No Content`, `400` bad input, `401` not authenticated, `403` not allowed, `404` not found, `429` too many requests.
- **Versioning**: `/v1/`, `/v2/`. Old versions often stay alive with weaker security.
- **Representations**: JSON mostly, sometimes XML. The `Content-Type` and `Accept` headers say which.

## How it works

Reading and updating an order:

```http
GET /api/v1/orders/1001 HTTP/1.1
Host: shop.example.test
Authorization: Bearer eyJhbGciOi...
Accept: application/json
```

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"id":1001,"status":"paid","items":[{"sku":"A12","qty":2}],"owner":17}
```

```http
PATCH /api/v1/orders/1001 HTTP/1.1
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json

{"status":"cancelled"}
```

The same commands with curl:

```bash
curl -s -H "Authorization: Bearer $TOKEN" https://shop.example.test/api/v1/orders/1001 | jq
curl -s -X PATCH -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
     -d '{"status":"cancelled"}' https://shop.example.test/api/v1/orders/1001
```

## Worked example: predicting the API from one request

You see the mobile app call `GET /api/v2/users/17/addresses`. From REST conventions you can build a test list:

1. `GET /api/v2/users/18/addresses`: another user's data (object-level authorization).
2. `POST /api/v2/users/17/addresses`, `DELETE /api/v2/users/17/addresses/3`: other methods on the same resource.
3. `GET /api/v1/users/17/addresses`: an older version that may lack new checks.
4. `GET /api/v2/users`: the whole collection, maybe admin-only.
5. `GET /api/v2/admin/users`: a predictable admin path (function-level authorization).

Each guess comes straight from the style, not from luck.

## Attack scenarios

- **BOLA/IDOR**: changing the ID in the path. The most common API flaw.
- **Method tampering**: `GET` is checked but `PUT` or `DELETE` on the same path is not.
- **Forgotten versions**: `/v1/` still deployed without the fixes made in `/v2/`.
- **Mass assignment**: sending extra JSON fields in `POST`/`PATCH`.
- **Verbose errors**: stack traces in `500` responses revealing frameworks and paths.

## Common mistakes

- Using `GET` for actions that change data (they get cached, logged and prefetched).
- Putting tokens or secrets in URLs, where they land in logs.
- Returning `200` with an error message in the body, which confuses clients and monitoring.

## Defences

- Authorize every method on every resource, on the server.
- Accept only the methods each endpoint needs. Return `405 Method Not Allowed` for others.
- Retire old API versions or give them the same controls.
- Return only the fields the client needs, and validate request bodies against a schema.
- Use HTTPS everywhere and send tokens in headers, not URLs.

## Practical exercises

1. Pick a public practice API (for example a TryHackMe API room) and map each resource and method in a table.
2. With curl and jq, fetch a resource, then pipe it through `jq 'keys'` to list its fields.
3. For one endpoint, try every method in the table above and note the status codes.

## Revision questions

1. What does "stateless" mean in REST, and where do credentials live as a result?
2. Which methods are idempotent, and why does that matter for retries?
3. What is the difference between `401` and `403`?
4. Give three test ideas you can derive from seeing `GET /api/v2/users/17`.
5. Why are old API versions a common source of vulnerabilities?
