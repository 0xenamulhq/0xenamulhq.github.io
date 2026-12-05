---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "Microservices",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 106,
  "prerequisites": [
    "client-server-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "software-architecture",
    "apis",
    "message-queues",
    "containers"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "Docker docs: microservices concepts",
      "url": "https://docs.docker.com/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Microservices split one big app into many small services that talk over the network.

## Definition

An architecture of independently deployable services communicating via APIs or messages, often in containers.

## Why it matters

More services mean more internal APIs, secrets and trust relationships; internal does not mean trusted.

## Core concepts

- **Service boundaries**.
- **Service-to-service authentication**.
- **API gateway**.
- **Secrets management**.
- **Observability**.

## How it works

1. Request enters via gateway.
2. Services call each other.
3. Each should authenticate callers.
4. Logs and traces follow the request.

## Worked example

Draw a lab app as three services and list which calls cross a trust boundary without authentication.

## Attack scenarios

SSRF into internal services, over-trusted internal APIs, lateral movement between services.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

mTLS or tokens between services, network policies, least-privilege service accounts.

## Revision questions

- Why is internal not trusted?
- How does SSRF relate to microservices?
