---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Data and communication",
  "title": "APIs",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 91,
  "prerequisites": [
    "functions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "rest-apis",
    "json-and-xml",
    "api-authentication",
    "api-authorization"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "references": [
    {
      "title": "OWASP: API Security Project",
      "url": "https://owasp.org/www-project-api-security/",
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

An API is a contract that lets programs talk to each other: send a request, get a structured answer.

## Definition

Application programming interfaces expose functions or data over a defined interface (library, REST, GraphQL, RPC).

## Why it matters

Modern apps are mostly APIs; their authentication, authorisation and validation are the bulk of current bounty work.

## Core concepts

- **Endpoints and methods**.
- **Request/response formats**.
- **Authentication**.
- **Versioning**.
- **Rate limits**.

## How it works

1. Client sends a request.
2. Server authenticates and authorises.
3. Handler processes and returns data.
4. Errors use status codes.

## Worked example

Call a public API with `curl -i` and read the status, headers and JSON body; then look at what an unauthenticated call returns.

## Attack scenarios

Mass assignment, BOLA, excessive data exposure and unprotected old versions.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Authentication, per-object authorization, schema validation, inventory of all versions.

## Revision questions

- What are the main API risks?
- Why track old API versions?
