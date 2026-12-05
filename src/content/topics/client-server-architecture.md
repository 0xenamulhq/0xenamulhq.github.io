---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "Client-server architecture",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 103,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "software-architecture",
    "sockets",
    "apis",
    "rest-apis"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "curl",
    "nc"
  ],
  "tools": [],
  "references": [
    {
      "title": "MDN Web Docs",
      "url": "https://developer.mozilla.org/",
      "kind": "official"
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

Clients ask, servers answer. A browser is the client; a web server and database are the servers.

## Definition

A model where clients send requests and servers process and respond, often over HTTP/TLS, with state kept server-side or in tokens.

## Why it matters

The golden rule: never trust the client. All security decisions belong on the server.

## Core concepts

- **Request/response**.
- **Stateless vs stateful**.
- **Thin vs thick clients**.
- **Trust boundary at the network**.
- **Caching and proxies**.

## How it works

1. Client builds a request.
2. Server validates and processes.
3. Server returns a response.
4. Client renders or acts.

## Worked example

Intercept a lab request in Burp, change a hidden field and see whether the server trusts it.

## Attack scenarios

Client-side-only checks are bypassed trivially.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Server-side validation and authorisation for every request.

## Revision questions

- Why never trust the client?
- What is a stateless server?
