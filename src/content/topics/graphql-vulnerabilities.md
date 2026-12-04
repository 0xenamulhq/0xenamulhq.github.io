---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Advanced web flaws",
  "title": "GraphQL vulnerabilities",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 188,
  "prerequisites": [
    "graphql"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "broken-access-control",
    "bola",
    "json",
    "http"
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
      "title": "PortSwigger: GraphQL API vulnerabilities",
      "url": "https://portswigger.net/web-security/graphql",
      "kind": "tutorial"
    },
    {
      "title": "OWASP GraphQL Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html",
      "kind": "official"
    },
    {
      "title": "CWE-639: Authorization Bypass Through User-Controlled Key",
      "url": "https://cwe.mitre.org/data/definitions/639.html",
      "kind": "standard"
    }
  ]
}
---
## In plain words

A normal API has many fixed URLs, one per task. GraphQL has **one** URL, and the client sends a small query describing exactly which fields it wants. That flexibility is also a risk: clients can ask for things the developer never intended, can ask for a lot at once, and can discover the whole menu if you let them.

## Definition

GraphQL vulnerabilities are weaknesses in GraphQL APIs such as exposed introspection, missing object-level authorisation, injection through arguments, unlimited query cost, and bypass of rate limits through batching.

## Why it matters

GraphQL is common in modern apps, and developers often add authorisation per page but forget it per field or object. One endpoint can reveal the entire data model.

## Core concepts

- **Query, mutation, subscription**: read, write and live updates.
- **Schema**: the typed list of everything available.
- **Introspection**: a built-in query that returns the schema. Great for developers; a map for attackers if left on.
- **Aliases and batching**: send many operations in one request.
- **Resolvers**: functions that fetch each field; each needs an authorisation check.
- **Depth and complexity**: nested queries can be extremely expensive.

## How it works

```http
POST /graphql HTTP/1.1
Content-Type: application/json
Cookie: session=...

{"query":"{ user(id: 2) { id email role } }"}
```

If the server only checks "are you logged in?" and not "may you see user 2?", this is an IDOR in GraphQL form.

## Worked example: discovery and checks

1. Find the endpoint (`/graphql`, `/api`, `/graphql/v1`).
2. Send the introspection query and read the types, fields and mutations, noting sensitive ones (`password`, `token`, `deleteUser`).
3. Test object access: request an ID that belongs to another test account.
4. Test batching for rate limits by sending multiple aliased login attempts in one request on a **lab**:

```json
{"query":"mutation { a: login(u:\"x\", p:\"1\") { ok } b: login(u:\"x\", p:\"2\") { ok } }"}
```

5. Report with the exact queries. Do not brute force real accounts.

## Attack scenarios

- Reading other users' data (BOLA/IDOR).
- Schema discovery that reveals hidden admin mutations.
- Bypassing login rate limits using aliases.
- Denial of service with deeply nested queries.
- Injection through arguments passed to SQL or NoSQL back ends.

## Common mistakes

- Leaving introspection on in production.
- Authorising only at the top-level query.
- No limits on depth, complexity or batch size.

## Defences

- Authorise in every resolver, checking the object against the user.
- Disable introspection in production (or restrict it).
- Limit query depth, cost and number of aliases; add timeouts.
- Validate inputs and use parameterised queries behind resolvers.
- Rate limit by operation count, not by HTTP request.

## Practical exercises

1. Do the PortSwigger lab "Accessing private GraphQL posts".
2. Write an introspection query and read the response for a lab app.

## Revision questions

1. What does introspection do?
2. Why does batching affect rate limits?
3. Where should authorisation checks live?
4. What are depth and complexity limits for?
5. How is a GraphQL IDOR the same as a REST IDOR?
