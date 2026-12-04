---
{
  "domain": "b6-api-security",
  "subject": "API foundations",
  "title": "GraphQL",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 190,
  "prerequisites": [
    "rest-architecture"
  ],
  "subtopics": [],
  "alsoIn": [
    "b4-programming-and-software-engineering",
    "b5-web-technologies-and-web-security"
  ],
  "related": [
    "graphql-vulnerabilities",
    "rest-architecture",
    "json",
    "api-authorization",
    "rate-limiting"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq"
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
      "title": "OWASP GraphQL Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "PortSwigger: GraphQL API vulnerabilities",
      "url": "https://portswigger.net/web-security/graphql",
      "kind": "tutorial"
    },
    {
      "title": "MDN: Using Fetch (sending JSON POST requests)",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

With REST you visit many counters to collect what you need: one for the user, one for their orders, one for each product. GraphQL is **one counter where you hand over a shopping list** and get exactly those items back in one bag. The client writes a query describing the shape of the data it wants, and the server fills it in.

## Definition

GraphQL is a query language and runtime for APIs, created at Facebook and open-sourced in 2015. A server publishes a **schema** of types and fields. Clients send **queries** (read), **mutations** (write) and **subscriptions** (live updates), usually as JSON in a `POST` to a single endpoint such as `/graphql`.

## Why it matters

GraphQL is common in modern single-page and mobile apps. Because there is one endpoint and the client controls the query shape, familiar REST testing habits (one URL per resource) do not apply directly. You must learn to read the schema, build queries, and look for access checks on **each field and resolver**, not each URL.

## Core concepts

- **Schema**: the contract. Types (`User`, `Order`), fields (`email`), arguments (`user(id: 5)`).
- **Query, mutation, subscription**: read, change, stream.
- **Resolver**: the server function that fetches each field. Authorization must live here or in a layer it calls.
- **Introspection**: a built-in query (`__schema`) that returns the whole schema. Useful in development, often disabled in production.
- **Variables**: values passed separately from the query text, like parameters in a prepared statement.
- **Aliases and batching**: asking for the same field many times in one request, under different names.
- **Fragments and nesting**: reusing pieces of queries and following relationships (`user { orders { items } }`).

## How it works

A query and its response:

```http
POST /graphql HTTP/1.1
Host: app.example.test
Content-Type: application/json
Authorization: Bearer eyJ...

{"query":"query($id: ID!){ user(id:$id){ name email orders { id total } } }","variables":{"id":"17"}}
```

```json
{"data":{"user":{"name":"Maria","email":"maria@example.test","orders":[{"id":"1001","total":42.5}]}}}
```

A mutation:

```graphql
mutation { updateProfile(input: {displayName: "Maria K"}) { id displayName } }
```

Asking the schema what exists (introspection, short form):

```bash
curl -s https://app.example.test/graphql -H 'Content-Type: application/json' \
  -d '{"query":"{ __schema { queryType { name } types { name } } }"}' | jq '.data.__schema.types[].name'
```

## Worked example: reading an unfamiliar GraphQL API

1. In DevTools, filter requests by `graphql`. Copy one real query the app sends.
2. Try introspection. If it works, load the result into a schema viewer (Burp can build queries from it) and list every query and mutation.
3. Look for interesting names: `adminUsers`, `deleteUser`, `internalNotes`, `resetPassword`.
4. Re-send a normal query with another user's `id`. If you get their data, the resolver is not checking ownership.
5. If introspection is disabled, field suggestions in error messages ("Did you mean `email`?") can still reveal names.

## Attack scenarios

- **Broken object and field authorization**: `user(id: 18)` returns another user, or a sensitive field like `passwordResetToken` is readable.
- **Introspection in production**: reveals hidden admin mutations.
- **Batching and alias abuse**: 1,000 login attempts or OTP guesses inside one HTTP request, bypassing per-request rate limits.
- **Deep or expensive queries**: nested relationships (`friends { friends { friends ... } } }`) that exhaust the server.
- **Injection** through arguments passed unsafely to SQL or other back ends.
- **CSRF** when the endpoint accepts `GET` or form-encoded `POST` with cookies.

## Common mistakes

- Checking authorization at the endpoint (`/graphql`) rather than per resolver.
- Assuming disabling introspection hides the schema.
- Rate-limiting by HTTP request instead of by operation.

## Defences

- Enforce authorization in resolvers or a shared business-logic layer, for each object and field.
- Disable introspection and field suggestions in production where possible.
- Limit query depth, complexity, alias count and batch size, and set timeouts.
- Rate-limit by operation and by user, not only by request.
- Use variables and parameterized back-end queries. Accept only `application/json` POST for mutations.

## Practical exercises

1. Run the introspection query against a deliberately vulnerable GraphQL lab and list all mutations.
2. Write one query using variables and one using an alias that requests the same field twice.
3. Complete the PortSwigger GraphQL labs, starting with "Accessing private GraphQL posts".

## Revision questions

1. What is the difference between a query, a mutation and a subscription?
2. Why is authorization in GraphQL best placed in resolvers?
3. What is introspection and why might it be disabled?
4. How can aliases bypass a rate limit that counts HTTP requests?
5. Name two ways to stop expensive nested queries.
