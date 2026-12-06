---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Protocols and tokens",
  "title": "Access tokens",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 427,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "oauth-2-0"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

An access token is a backstage pass: it proves the bearer was already let in through the front door, and for as long as it's valid, nobody checks credentials again at any door it opens.

## Definition

A credential (often a JWT or an opaque reference string) issued after successful authentication/authorization, presented on each subsequent API request to prove the caller is allowed to access a given resource, typically short-lived.

## Why it matters

Nearly every modern API — REST, GraphQL, mobile backends — authorizes requests via a bearer access token rather than re-checking a password on every call, which makes how that token is issued, scoped, stored, and expired a central part of the application's entire security posture.

## Mental model

An access token is handed out like a hotel key card: present it and every door it's coded for opens, no further ID check, for as long as it's valid — which is exactly why its scope and lifetime matter more than almost anything else about how it's built.

## Deep dive

The practical security of access tokens comes down to three independent levers that are easy to get only one or two of right: scope (does this token grant exactly what's needed, or blanket account access), lifetime (how long does a stolen token stay useful), and storage (can client-side script or a careless log line get at it). A narrowly-scoped, five-minute token stored in an httpOnly cookie is a fundamentally different risk than a full-account-scope, week-long token sitting in `localStorage` — even though both are technically "access tokens" doing the same conceptual job.

## Core concepts

- **Bearer semantics**: whoever presents the token is granted its access, with no further proof of identity required — which is exactly why token theft is as dangerous as credential theft.
- **Scope limiting**: a well-designed access token carries a scope (what it can actually do), not blanket account access, limiting blast radius if it's stolen.
- **Short lifetime by design**: access tokens are meant to be short-lived specifically to limit the damage window of a leaked token; long-lived refresh tokens handle getting new ones.
- **JWT vs opaque tokens**: a JWT access token is self-contained and verifiable without a database lookup (fast, but hard to revoke early); an opaque token requires a lookup but can be revoked instantly.
- **Storage matters as much as issuance**: a well-scoped, short-lived token stored in an XSS-vulnerable location (like `localStorage`) is still fully exposed to any script injection on that page.

## How it works

1. A client authenticates (directly, or via an OAuth/OIDC flow).
2. The authorization server issues an access token, scoped to specific permissions and with a defined lifetime.
3. The client includes the token (typically as a Bearer token in an Authorization header) on each subsequent API request.
4. The resource server validates the token (signature and/or lookup) and checks its scope before serving the request.

## Worked example

Decode a sample JWT access token (e.g. at jwt.io, offline) and inspect its claims, scope, and expiry, noting exactly what information the token carries in plaintext (JWTs are typically signed, not encrypted, unless explicitly using JWE).

## Attack scenarios

An SPA storing its access token in `localStorage` for convenience, on an application with any XSS vulnerability anywhere on the same origin, hands that token to the attacker's injected script just as completely as if the user had typed their password into it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Scope access tokens as narrowly as the task requires, keep lifetimes short, store tokens in storage genuinely resistant to script access where possible (e.g. httpOnly cookies for web clients), and validate signature and scope on every request server-side.

## Whitebox: source to sink

```javascript
// Vulnerable: broad scope, long lifetime, readable by any script on the page
const token = await getAccessToken({ scope: "full_account_access", expiresIn: "7d" });
localStorage.setItem("access_token", token);   // any XSS on this origin can read this

// Fixed: narrow scope, short lifetime, not script-readable
const token = await getAccessToken({ scope: "read:profile", expiresIn: "5m" });
// token delivered via an httpOnly, Secure, SameSite cookie instead —
// never touches `localStorage` or any script-accessible storage at all
```

## Practise this (labs, in order)

1. Decode a sample JWT access token at jwt.io (offline/local mode) and identify its scope and expiry claims.
2. **PortSwigger**: labs covering JWT and OAuth access-token handling: https://portswigger.net/web-security

## Chains

A stored-XSS bug anywhere on an origin that keeps its access token in `localStorage` hands an attacker a fully valid, often broadly-scoped token with zero additional exploitation needed — the XSS alone completes full account takeover.

## Study real reports

**HackerOne Hacktivity**, search **"access token"**, **"token leak"**: https://hackerone.com/hacktivity

## Interview questions

1. Why do scope, lifetime, and storage each independently affect an access token's real-world risk?
2. Why is an httpOnly cookie generally safer storage for a token than `localStorage`?
3. Why can a JWT's claims be read by anyone who intercepts it, even though the token is "signed"?

## Revision questions

- Why does 'bearer' semantics make token theft as dangerous as credential theft?
- Why should access tokens be short-lived even when they're properly scoped?
- Why is a JWT's content considered plaintext-readable even though it's signed?
