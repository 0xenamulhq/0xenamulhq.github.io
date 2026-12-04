---
{
  "domain": "b6-api-security",
  "subject": "API protections",
  "title": "API gateway security",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 203,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "rate-limiting",
    "api-authentication",
    "api-inventory",
    "reverse-proxies",
    "zero-trust",
    "tls"
  ],
  "written": true,
  "commands": [
    "curl"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "cloud-security-engineer",
    "application-security-engineer"
  ],
  "references": [
    {
      "title": "OWASP API Security Top 10 (2023): API8 Security Misconfiguration",
      "url": "https://owasp.org/API-Security/editions/2023/en/0xa8-security-misconfiguration/",
      "kind": "official"
    },
    {
      "title": "AWS: Security in Amazon API Gateway",
      "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/security.html",
      "kind": "official"
    },
    {
      "title": "OWASP Microservices Security Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-04"
}
---
## In plain words

An API gateway is the **front gate of a building with many offices**. Every visitor passes through it: the guard checks the pass, counts visitors, logs who came in, and directs them to the right office (service). It is a great place to apply common rules once. The danger is believing the gate is the *only* security: if a side door leads straight to an office, or the offices trust anyone who says "the guard let me in", the gate protects nothing.

## Definition

An API gateway is a reverse proxy that sits in front of backend services and centralises cross-cutting concerns: TLS termination, authentication and token validation, rate limiting, request validation, routing, logging and sometimes transformation. Examples include cloud services (such as Amazon API Gateway or Azure API Management) and self-hosted gateways (such as Kong or NGINX-based setups). API gateway security covers both configuring the gateway safely and making sure it cannot be bypassed.

## Why it matters

- Consistent controls across dozens or hundreds of services.
- A single choke point for monitoring and inventory (unknown routes become visible).
- Misconfiguration has wide impact: one wrong rule can expose many services.

## Core concepts

- **TLS termination**: the gateway handles HTTPS. Traffic behind it should still be protected (mTLS or private networks).
- **Authentication offload**: the gateway validates tokens, then passes identity to services.
- **Identity propagation**: how the gateway tells services who the user is (a signed internal token is safer than a plain header).
- **Rate limits and quotas**: per key, per user, per route.
- **Schema validation and size limits**: reject malformed requests early.
- **Routing rules**: which paths go to which service. Overly broad wildcards expose internal routes.
- **Defence in depth**: services still verify identity and authorization themselves.

## How it works

```text
Client ──HTTPS──► Gateway ──mTLS──► Orders service
                    │                Users service
                    │                Admin service (internal only)
                    ├─ validate JWT (issuer, audience, expiry)
                    ├─ rate limit per user
                    ├─ validate body against OpenAPI schema
                    ├─ route /api/orders/* → orders
                    └─ log request ID, user, status
```

A safe identity hand-off: the gateway validates the user's token and forwards a short-lived, signed internal token. The service verifies that signature. An unsafe hand-off: the gateway adds `X-User-Id: 17` and the service believes any request carrying that header.

## Worked example: testing for gateway bypass (authorised test only)

1. Note the public API host, for example `api.example.test`, which goes through the gateway.
2. Look for the backend's own address: DNS names such as `orders-internal.example.test`, IPs in error messages, cloud default hostnames, old load balancers.
3. Send the same request directly to the backend without a token:

```bash
curl -s -i https://orders-internal.example.test/api/orders/1001
```

4. Send a request through the gateway with an added header the backend might trust:

```bash
curl -s -i https://api.example.test/api/orders/1001 -H "X-User-Id: 18" -H "Authorization: Bearer $TOKEN_A"
```

5. Try path tricks against routing rules: `/api/orders/..;/admin/`, `/API/admin`, double slashes, encoded slashes. Different parsing between gateway and service can reach routes the gateway meant to block.

## Attack scenarios

- Direct access to backend services that skip the gateway's authentication.
- Spoofed identity headers (`X-User-Id`, `X-Forwarded-User`) accepted by services.
- Path normalisation differences letting blocked routes through.
- Overly broad routes exposing internal or admin services publicly.
- Missing or inconsistent rate limits on some routes.
- Verbose gateway errors and default management interfaces left exposed.

## Common mistakes

- Treating the gateway as the only authorization layer.
- Leaving backends reachable from the internet "temporarily".
- Forwarding client-supplied identity headers unchanged.
- Debug, admin or management endpoints of the gateway itself exposed publicly.

## Defences

- Make backends reachable only from the gateway (private network, security groups, mTLS).
- Strip incoming identity headers at the gateway and propagate identity with signed tokens.
- Keep authorization checks inside each service as well.
- Normalise paths consistently and deny by default in routing rules.
- Restrict the gateway's own management interfaces and keep it patched.
- Use the gateway's logs and route list as an input to the API inventory.

## Practical exercises

1. Draw your own diagram of a gateway in front of three services, marking where each control runs.
2. Read the AWS API Gateway security documentation and list which controls it offers.
3. In a lab with a reverse proxy, try one path-normalisation trick and explain the result.

## Revision questions

1. Name five controls commonly centralised in an API gateway.
2. Why must backend services still check authorization?
3. What is the risk of trusting an `X-User-Id` header?
4. How can different path parsing between gateway and service cause a bypass?
5. How does a gateway help with API inventory?
