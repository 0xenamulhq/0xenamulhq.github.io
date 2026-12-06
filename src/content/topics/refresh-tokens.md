---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Protocols and tokens",
  "title": "Refresh tokens",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 428,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "access-tokens"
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

A refresh token is the one credential in a modern auth flow that's deliberately long-lived — which is exactly why it needs to be the most carefully protected one, not the most casually handled.

## Definition

A long-lived credential, issued alongside an access token, used solely to obtain a new access token (and often a new refresh token) once the original access token expires, without forcing the user to re-authenticate from scratch.

## Why it matters

Refresh tokens let applications keep short-lived access tokens (good for limiting blast radius) without constantly forcing users to log in again — but that convenience shifts essentially all the long-term risk onto protecting the refresh token itself.

## Mental model

An access token is a day pass you throw away at the end of the day; a refresh token is the master key that prints you a new day pass each morning — lose the master key, and an attacker gets a fresh day pass every single day until someone notices.

## Deep dive

Rotation-with-reuse-detection is the single most important design decision in refresh-token security, and it's worth understanding precisely why: without it, a stolen refresh token is valid for its entire lifetime, silently, with no way to tell the legitimate user's traffic apart from the attacker's. With rotation, every refresh exchange invalidates the previous token and issues a new one — so if the legitimate user and an attacker are both holding (unknowingly, in the attacker's case) a copy of the same refresh token, whichever one uses it first "wins" that rotation, and the other party's next attempted refresh will be rejected using an already-invalidated token. That rejection is exactly the signal a well-built system uses to immediately revoke the entire token chain, cutting off both parties and forcing a fresh, full re-authentication — turning an otherwise invisible, long-term compromise into a detectable, bounded one.

## Core concepts

- **Long lifetime, high value**: often valid for days, weeks, or until explicitly revoked — stealing one can yield far more than stealing an access token with a 15-minute lifespan.
- **Refresh token rotation**: issuing a brand-new refresh token on every use, and invalidating the previous one, so a leaked-but-not-yet-used refresh token has a narrow usability window.
- **Reuse detection**: if a rotated-out refresh token is ever presented again (a strong signal of theft/replay), a well-built system revokes the entire token family immediately, not just that one token.
- **Storage requirements are stricter than for access tokens**: given the lifetime and value, refresh tokens need the strongest available storage (httpOnly, secure cookies, or secure device-native storage), never `localStorage`.
- **Revocation must actually work**: because refresh tokens are long-lived, a real, immediate revocation mechanism (not just 'wait for expiry') is essential for responding to compromise.

## How it works

1. A client exchanges valid credentials (or an OAuth flow) for both an access token and a refresh token.
2. When the access token expires, the client presents the refresh token to obtain a new access token (and typically a new refresh token).
3. The old refresh token is invalidated (rotation).
4. If an already-invalidated refresh token is ever presented again, the system treats this as a signal of compromise and revokes the whole token family.

## Worked example

Read how refresh-token rotation and reuse detection are implemented in a well-documented OAuth library or service, and explain in your own words why reuse of an already-rotated-out token is treated as a compromise signal rather than just an error.

## Attack scenarios

A mobile app that stores a non-rotating, long-lived refresh token in plaintext shared storage on a device, with no reuse-detection in place, means a single moment of device compromise can yield an attacker persistent, undetected access long after the original theft.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Implement refresh-token rotation with reuse detection, store refresh tokens with the strongest available protection for the platform, and maintain a real, immediate revocation path independent of natural expiry.

## Whitebox: source to sink

```text
Conceptual refresh-token rotation and reuse-detection flow:

1. Client exchanges refresh_token_A for a new access token + refresh_token_B.
   refresh_token_A is now marked invalid server-side.
2. Later, someone presents refresh_token_A again (the legitimate client,
   if an attacker already rotated it first — or an attacker, if the
   legitimate client already rotated it first).
3. Server detects refresh_token_A was already used/invalidated.
4. Server treats this as a compromise signal: revokes the ENTIRE token
   family (not just token_A), forcing full re-authentication for both
   the legitimate user and the attacker.
```

## Practise this (labs, in order)

1. Read a well-documented OAuth provider's refresh-token rotation documentation (Auth0, Okta, or similar) and map its described reuse-detection behaviour onto the flow above.
2. **TryHackMe/PortSwigger**: OAuth and JWT labs touching token lifecycle issues: https://portswigger.net/web-security

## Chains

A stolen refresh token with no rotation in place gives an attacker silent, renewable access for its entire (often weeks-long) lifetime — turning a single moment of theft (a leaked mobile backup, a compromised CI secret) into long-running, undetected account access.

## Study real reports

**HackerOne Hacktivity**, search **"refresh token"**: https://hackerone.com/hacktivity

## Interview questions

1. What does refresh-token rotation protect against that a non-rotating refresh token doesn't?
2. Why does reusing an already-rotated-out token revoke the whole token family, not just that one token?
3. Why do refresh tokens need stronger storage protection than access tokens?

## Revision questions

- Why do refresh tokens need stronger protection than access tokens despite serving a narrower purpose?
- What does refresh-token rotation accomplish that a single long-lived refresh token doesn't?
- Why does presenting an already-rotated-out refresh token indicate likely compromise?
