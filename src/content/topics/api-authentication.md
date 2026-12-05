---
{
  "domain": "b6-api-security",
  "subject": "API access control",
  "title": "API authentication",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 194,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "authentication",
    "api-keys",
    "jwt",
    "oauth-2-0",
    "access-tokens",
    "refresh-tokens",
    "api-authorization",
    "rate-limiting"
  ],
  "written": true,
  "commands": [
    "curl",
    "jq"
  ],
  "tools": [
    "burp-suite"
  ],
  "roles": [
    "api-security-specialist",
    "application-security-engineer",
    "web-application-penetration-tester"
  ],
  "references": [
    {
      "title": "OWASP: API Security Top 10",
      "url": "https://owasp.org/www-project-api-security/",
      "kind": "standard"
    },
    {
      "title": "PortSwigger Web Security Academy: API testing labs",
      "url": "https://portswigger.net/web-security/api-testing",
      "kind": "tutorial"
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

An API has no login page, so it proves who is calling with keys, tokens or signed requests. Weak or missing proof is the API equivalent of an unlocked front door.

## Definition

API authentication verifies the identity of a client or user calling an API using mechanisms such as API keys, bearer tokens (JWT/OAuth), mutual TLS or request signing.

## Why it matters

Broken authentication is in the OWASP API Top 10. Mistakes include long-lived keys in URLs, no rate limiting on token endpoints, weak JWT validation and unauthenticated 'internal' endpoints.

## Core concepts

- **API keys**: identify an application, not a user; easily leaked.
- **Bearer tokens**: possession equals access; keep short-lived.
- **OAuth 2.0 / OIDC**: delegated access; see [OAuth 2.0](../topics/oauth-2-0/).
- **JWT**: signed tokens; see [JWT](../topics/jwt/).
- **mTLS and signing**: strong machine-to-machine proof.

## How it works

1. Client obtains a credential or token.
2. Client sends it in a header on each call.
3. Server validates signature/expiry/audience.
4. Server maps it to an identity and scopes.

## Worked example

Remove the `Authorization` header from a lab request and repeat it. If the data still returns, the endpoint is unauthenticated. Then try an expired token and a token for another audience.

## Attack scenarios

Leaked keys in repositories or mobile apps, algorithm confusion in JWTs, credential stuffing against token endpoints, endpoints forgotten in the auth middleware.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Short-lived tokens, secure storage, strict validation (signature, exp, aud, iss), rate limiting and lockouts, rotate keys, never put secrets in URLs.

## Revision questions

- API key vs bearer token?
- What claims must a server validate on a JWT?
