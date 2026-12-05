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
  "depth": "deep"
}
---
## In plain words

An API has no login page, so it proves who is calling with keys, tokens or signed requests. Weak or missing proof is the API equivalent of an unlocked front door.

## Definition

API authentication verifies the identity of a client or user calling an API using mechanisms such as API keys, bearer tokens (JWT/OAuth), mutual TLS or request signing.

## Why it matters

Broken authentication is in the OWASP API Top 10. Mistakes include long-lived keys in URLs, no rate limiting on token endpoints, weak JWT validation and unauthenticated 'internal' endpoints.

## Mental model

An API has no login form to squint at suspiciously — it only has whatever credential rides along with each call, so the entire trust model collapses to 'is this bearer token/key genuinely valid right now.'

## Deep dive

API keys identify an *application*, not a specific user, which is exactly why they're routinely over-trusted: a leaked key (committed to a public repo, bundled inside a mobile app, logged by a proxy) grants whatever that application could do, indefinitely, until someone notices and rotates it. Bearer tokens (JWTs, OAuth access tokens) are meant to be short-lived specifically to limit that blast radius, but only if the server actually enforces expiry (`exp`), audience (`aud`) and issuer (`iss`) — a server that checks the signature and stops there is accepting any still-signed token regardless of whether it was meant for this API at all. The quiet failure mode is the endpoint everyone forgot: a new route added without running it through the same authentication middleware as everything else, reachable with no credential whatsoever.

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

## Whitebox: source to sink

```python
# Vulnerable: signature checked, nothing else
payload = jwt.decode(token, PUBLIC_KEY, algorithms=['RS256'])
return handle_request(payload)

# Fixed: full claim validation, scoped to this exact API
payload = jwt.decode(token, PUBLIC_KEY, algorithms=['RS256'],
                      audience='orders-api', issuer='https://auth.example')
if payload['exp'] < time.time():
    abort(401)
```

## Practise this (labs, in order)

1. **OWASP API Security Top 10** (API2: Broken Authentication): https://owasp.org/www-project-api-security/
2. **PortSwigger — API testing labs**: https://portswigger.net/web-security/api-testing

## Chains

A leaked API key found in a public repository or a decompiled mobile app, combined with no server-side audience check, lets an attacker call a production API meant for an entirely different client application.

## Study real reports

**HackerOne Hacktivity**, search **"API key"**, **"leaked token"**: https://hackerone.com/hacktivity

## Interview questions

1. Why is an API key not a substitute for per-user authentication?
2. Name the three JWT claims a server must validate beyond the signature.
3. How do forgotten/undocumented endpoints usually end up unauthenticated?

## Revision questions

- API key vs bearer token?
- What claims must a server validate on a JWT?
