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
  "depth": "standard"
}
---
## In plain words

GraphQL lets a client ask for exactly the fields it wants from one endpoint. Great flexibility for developers, and for testers: one URL hides a whole schema to explore.

## Definition

GraphQL is a query language and runtime for APIs where clients send structured queries and mutations to a typed schema, typically at a single endpoint such as `/graphql`.

## Why it matters

GraphQL concentrates the API surface in one place and exposes introspection, deep nesting, aliases and batching, which create access-control, information-disclosure and denial-of-service issues. See the deep dive [GraphQL vulnerabilities](../topics/graphql-vulnerabilities/).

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

## Revision questions

- Why is introspection a risk?
- How do aliases defeat naive rate limiting?
