---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Protocols and tokens",
  "title": "OpenID Connect",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 424,
  "prerequisites": [
    "oauth-2-0"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "oauth-2-0"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    },
    {
      "title": "OpenID Connect Core specification",
      "url": "https://openid.net/specs/openid-connect-core-1_0.html",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

OpenID Connect takes OAuth 2.0 — a framework built for authorization, not authentication — and adds the one thing it was missing: a standardized, verifiable way to actually prove who the user is.

## Definition

An identity layer built on top of OAuth 2.0, adding a standardized ID Token (a JWT containing verified identity claims) alongside OAuth's existing access token, specifically designed for authentication (who is this user) rather than just authorization (what can this token access).

## Why it matters

A huge number of real-world 'Sign in with Google/Microsoft/Apple' buttons are OpenID Connect under the hood — understanding that OAuth alone was never designed to answer 'who is this user' explains exactly why this extra layer exists and what breaks when developers mistakenly use bare OAuth access tokens for authentication instead.

## Core concepts

- **ID Token vs access token**: the ID Token (a JWT with identity claims like subject, issuer, audience, expiry) is OIDC's actual contribution; the access token still does OAuth's original authorization job.
- **The classic OAuth-for-authentication mistake**: using a bare OAuth access token (meant to authorize API calls) as a proxy for 'this proves who the user is' is a well-documented anti-pattern OIDC was built specifically to fix.
- **Standardized claims**: `sub` (subject/user ID), `iss` (issuer), `aud` (audience/client ID), `exp` (expiry) — a consistent, verifiable claim set every OIDC-compliant provider must include.
- **Discovery document**: a well-known endpoint (`/.well-known/openid-configuration`) that lets clients automatically discover an IdP's endpoints and public keys, rather than hardcoding them.
- **Builds on, doesn't replace, OAuth 2.0**: OIDC reuses OAuth's authorization flows and simply adds the identity layer on top.

## How it works

1. A client initiates an OAuth-style authorization flow, requesting the `openid` scope.
2. The identity provider authenticates the user and issues both an access token (OAuth) and an ID Token (OIDC) upon success.
3. The client verifies the ID Token's signature and claims (issuer, audience, expiry) to confirm the user's identity.
4. The access token, separately, is used for any subsequent authorized API calls, exactly as in plain OAuth.

## Worked example

Decode a sample OIDC ID Token (e.g. from a 'Sign in with Google' test flow) and identify its `sub`, `iss`, `aud`, and `exp` claims, distinguishing it from a plain OAuth access token that carries no such identity guarantees.

## Attack scenarios

An application that treats a bare OAuth access token (obtained from a third-party API) as proof of the user's identity, without OIDC's ID Token and its verified claims, can be tricked by any party holding a validly-issued access token for a completely different, unintended purpose — the exact confusion OIDC exists to resolve.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use OpenID Connect (not bare OAuth) whenever the goal is authentication, always verify the ID Token's signature and claims (issuer, audience, expiry) rather than trusting it blindly, and rely on the discovery document rather than hardcoding IdP endpoints.

## Revision questions

- Why isn't a bare OAuth access token sufficient proof of a user's identity?
- What does the ID Token add on top of what OAuth 2.0 already provides?
- What claims should a client verify before trusting an ID Token?
