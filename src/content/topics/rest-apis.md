---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "REST APIs",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 105,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "apis",
    "json-and-xml",
    "api-authorization",
    "client-server-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl",
    "jq"
  ],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "OWASP: REST Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Web Security Academy (see the bugs in context)",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

REST APIs expose resources at URLs and use HTTP methods (GET, POST, PUT, DELETE) to act on them.

## Definition

A style of API design using resource URLs, standard methods, status codes and usually JSON.

## Why it matters

Most targets you test are REST; method handling, object IDs and content types drive most findings.

## Core concepts

- **Resources and URLs**.
- **Methods and idempotency**.
- **Status codes**.
- **Authentication tokens**.
- **Pagination and filtering**.

## How it works

1. Client sends `GET /orders/5`.
2. Server authenticates.
3. Server checks the object.
4. Returns JSON and status.

## Worked example

Run the same `GET /orders/<id>` request with different tokens and methods; note which respond differently.

## Attack scenarios

BOLA, method override, verbose errors, excessive data exposure.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Per-object authorization, consistent method handling, minimal responses.

## Revision questions

- Which HTTP methods are idempotent?
- What is BOLA?
