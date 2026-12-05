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
    "rate-limiting",
    "api-security-testing-methodology",
    "idor"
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
      "title": "PortSwigger Web Security Academy: GraphQL API vulnerabilities labs",
      "url": "https://portswigger.net/web-security/graphql",
      "kind": "tutorial"
    },
    {
      "title": "OWASP: GraphQL Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html",
      "kind": "standard"
    },
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05",
  "depth": "deep"
}
---
## In plain words

GraphQL lets a client ask for exactly the fields it wants from one endpoint. Great flexibility for developers, and for testers: one URL hides a whole schema to explore.

## Definition

GraphQL is a query language and runtime for APIs where clients send structured queries and mutations to a typed schema, typically at a single endpoint such as `/graphql`.

## Why it matters

GraphQL concentrates the API surface in one place and exposes introspection, deep nesting, aliases and batching, which create access-control, information-disclosure and denial-of-service issues. See the deep dive [GraphQL vulnerabilities](../topics/graphql-vulnerabilities/).

## Mental model

A REST API is a building with many separate doors, each guarded individually; GraphQL is one door with a receptionist who'll fetch almost anything from inside if you just ask for it by name — convenient, and a much bigger single point to secure.

## Deep dive

Because every GraphQL operation funnels through one endpoint, security has to live inside each resolver (the function that actually fetches a field's data) rather than at the URL-routing layer REST testers are used to — a resolver for `user.privateNotes` can be just as unguarded as a whole forgotten REST endpoint, but it's buried inside a schema instead of sitting in a route table. Introspection (a built-in feature letting clients ask the schema to describe itself) is a huge recon shortcut when left enabled in production: it hands a tester the entire map of types, queries and mutations, including ones with no UI ever built for them. Aliases and batching compound the authorization problem — a single HTTP request can bundle many operations together, which also means a naive per-request rate limit can be defeated by just batching more operations into fewer requests.

## Core concepts

- **Schema**: types, queries, mutations.
- **Introspection**: self-describing schema, should be off in production.
- **Resolvers**: code that fetches each field; where authorization often goes missing.
- **Aliases and batching**: many operations in one request.
- **Depth and complexity**: expensive queries.

## How it works

1. Find the endpoint.
2. Read the schema via introspection (or suggestions if disabled).
3. Map queries and mutations to features.
4. Test authorization per field and object.

## Worked example

On a PortSwigger GraphQL lab, send an introspection query, list types, find a field returning user data, and test whether another user's ID is accepted. That is IDOR through GraphQL.

## Attack scenarios

Missing object-level checks in resolvers, batching to bypass rate limits, introspection leaking hidden mutations, depth abuse for denial of service.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Disable introspection in production, enforce authorization in every resolver, limit depth and cost, rate-limit by operation count, validate inputs.

## Whitebox: source to sink

```javascript
// Vulnerable: resolver returns the field with no ownership check
const resolvers = {
  Query: {
    user: (_, { id }) => db.getUser(id),       // any id, any caller
  },
};

// Fixed: resolver checks the caller against the object, same as a REST handler would
const resolvers = {
  Query: {
    user: (_, { id }, context) => {
      if (id !== context.currentUser.id && !context.currentUser.isAdmin) {
        throw new ForbiddenError();
      }
      return db.getUser(id);
    },
  },
};
```

## Practise this (labs, in order)

1. **PortSwigger — GraphQL API vulnerabilities labs**: https://portswigger.net/web-security/graphql
2. **OWASP GraphQL Cheat Sheet**: https://cheatsheetseries.owasp.org/cheatsheets/GraphQL_Cheat_Sheet.html

## Chains

Introspection (disabled in the UI but still enabled on the endpoint) reveals a `deleteUser` mutation never exposed to normal users; missing function-level authorization in that resolver then lets any authenticated caller invoke it directly.

## Study real reports

**HackerOne Hacktivity**, search **"GraphQL"**, **"introspection"**: https://hackerone.com/hacktivity

## Interview questions

1. Why is introspection a recon goldmine even if the front-end never uses most of the schema?
2. Why does GraphQL push authorization logic into resolvers instead of routes?
3. How can aliasing/batching defeat a naive per-request rate limiter?

## Revision questions

- Why is introspection a risk?
- How do aliases defeat naive rate limiting?
