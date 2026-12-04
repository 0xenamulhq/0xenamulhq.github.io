---
{
  "domain": "b5-web-technologies-and-web-security",
  "subject": "Web foundations",
  "title": "Client-server communication",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 130,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "http",
    "http-methods",
    "websockets",
    "json"
  ],
  "written": true,
  "lastReviewed": "2026-12-04",
  "commands": [
    "curl"
  ],
  "tools": [
    "browser-devtools",
    "burp-suite"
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
      "title": "MDN: Client-Server overview",
      "url": "https://developer.mozilla.org/en-US/docs/Learn/Server-side/First_steps/Client-Server_overview",
      "kind": "official"
    },
    {
      "title": "MDN: Overview of HTTP",
      "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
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

The web is a conversation. The **client** (your browser or app) asks, the **server** answers. Everything else is detail about how they ask (HTTP, WebSockets), what they say (HTML, JSON) and who they trust. When you test a site you are listening in on this conversation and speaking in the client's place.

## Definition

Client-server communication is the pattern in which a client initiates requests over a network and a server processes them and returns responses, using protocols such as HTTP(S) and WebSocket.

## Why it matters

Because the client is controlled by the user, every message from it can be forged. All trust decisions must therefore be made on the server.

## Core concepts

- **Request/response** (HTTP): stateless; each request stands alone.
- **State** is added by cookies, tokens and sessions.
- **Push and real-time**: WebSockets, Server-Sent Events.
- **APIs**: JSON over HTTP (REST, GraphQL).
- **Tiers**: client, web server or reverse proxy, application server, database.
- **Intermediaries**: proxies, CDNs and load balancers that can change messages.

## How it works

```http
GET /api/orders/5 HTTP/1.1
Host: shop.example.test
Authorization: Bearer eyJ...

HTTP/1.1 200 OK
Content-Type: application/json

{"id":5,"total":42.0}
```

## Worked example: where could you tamper?

Draw the path for the call above:

```text
Browser -> CDN -> Load balancer -> App server -> Database
```

For each arrow, list what you control or what could differ: the browser (everything in the request), the CDN (caching rules), the app (authorisation), the database (injection). This map decides which tests to run.

## Attack scenarios

- Forged or modified client requests.
- Intermediary disagreement (request smuggling, cache attacks).
- Missing server-side authorisation.
- Interception on unencrypted links.

## Common mistakes

- Treating the front end as a trusted part of the system.
- Forgetting intermediaries.

## Defences

- Authenticate and authorise on the server for every request.
- Use TLS everywhere.
- Validate all inputs and keep the intermediaries consistent.

## Practical exercises

1. Draw the request path of a site you are allowed to test.
2. Capture one API call and mark which fields the client controls.

## Revision questions

1. What does "stateless" mean for HTTP?
2. How is state added?
3. Why can the client not be trusted?
4. Name three intermediaries.
5. When would you use WebSockets?
