---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "SSO",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 415,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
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
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Single Sign-On turns 'remembering ten passwords for ten apps' into 'trusting one identity provider for all ten' — a genuine usability and security win, as long as that one identity provider is actually well-defended.

## Definition

An authentication scheme letting a user log in once with a central identity provider (IdP) and gain access to multiple independent applications (service providers) without re-authenticating to each one separately, typically via SAML or OpenID Connect.

## Why it matters

SSO reduces password fatigue and password reuse across services (both real security wins), but it also concentrates risk: compromising the single identity provider now yields access to every connected application at once, rather than just one.

## Core concepts

- **Identity Provider (IdP) vs Service Provider (SP)**: the IdP authenticates the user once; each SP trusts the IdP's assertion rather than authenticating independently.
- **Underlying protocols**: SAML (XML-based, common in enterprise) and OpenID Connect (JSON/OAuth-based, common in modern web/mobile) are the two dominant ways SSO assertions are actually implemented.
- **Blast radius concentration**: SSO trades many independent attack surfaces for one high-value one — the IdP becomes the single point of both failure and defense.
- **Session vs assertion lifetime**: how long an SSO session stays valid at the IdP, versus how long each SP's own session persists after receiving an assertion, are independent and often inconsistently configured.
- **Logout is harder than it looks**: 'single logout' (ending all SP sessions when the IdP session ends) is a known, frequently-incomplete feature across real SSO deployments.

## How it works

1. A user attempts to access a service provider application.
2. The SP redirects the user to the identity provider for authentication (if no valid IdP session exists yet).
3. The user authenticates once at the IdP.
4. The IdP issues a signed assertion/token back to the SP, which trusts it and grants access without requiring separate credentials.

## Worked example

Walk through a real SSO login (Google/Microsoft/Okta-backed) for any app you use, and in the browser's network tab identify the redirect to the IdP and the assertion/token handed back to the application afterward.

## Attack scenarios

An organisation whose single IdP account for a departing employee isn't immediately deprovisioned still has that account's SSO access live across every connected application simultaneously — a single missed offboarding step with multiplied blast radius.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Harden the IdP itself as the organisation's single highest-value target (strong MFA, monitoring, rapid deprovisioning), implement single logout correctly, and keep SP-side session lifetimes aligned with IdP session policy.

## Revision questions

- Why does SSO concentrate risk even as it reduces password-related risk?
- What's the practical difference between the IdP and an SP in an SSO flow?
- Why is 'single logout' harder to implement correctly than single login?
