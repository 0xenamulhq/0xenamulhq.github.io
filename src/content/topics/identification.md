---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "Identification",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 413,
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
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Identification answers 'who are you claiming to be' — a claim anyone can make, true or not — which is exactly why it's treated as logically distinct from authentication, which answers 'can you prove it.'

## Definition

The act of a user asserting an identity to a system (typically via a username, email, or account ID), prior to and separate from authentication, which verifies that claimed identity is genuine.

## Why it matters

Conflating identification with authentication is a common design mistake: a username field alone establishes nothing about who's really typing, and systems that treat 'I typed a valid username' as any kind of security signal (e.g. different error messages for valid vs invalid usernames) leak information to an attacker for free.

## Core concepts

- **A claim, not proof**: identification is just an assertion ('I am jdoe') — it carries no security guarantee on its own.
- **Distinct from authentication**: authentication is the step that actually verifies the identification claim (password, MFA, etc.).
- **Username enumeration risk**: systems that respond differently to a valid vs. invalid identification claim (different error messages, timing differences) leak which identities exist without anyone needing to break authentication at all.
- **Identifiers should be unique and stable**: a username, email, or account ID used for identification needs to uniquely and durably map to one identity within the system.
- **Also used downstream**: the identity claimed at this step determines which account's credentials get checked during authentication, and which permissions get evaluated during authorization.

## How it works

1. A user provides an identifier (username, email) to the system.
2. The system looks up whether an account matching that identifier exists.
3. The claimed identity is passed to the authentication step for verification.
4. If authentication succeeds, the system now trusts that this identifier does correspond to this user for the rest of the session.

## Worked example

Try logging into a test application with a definitely-nonexistent username versus a known-valid one with a wrong password, and compare the exact error messages and response times returned for each.

## Attack scenarios

A login form that returns 'invalid password' for a known username but 'user not found' for an unknown one hands an attacker a free, authentication-bypass-free way to enumerate every valid username in the system before ever attempting a single password guess.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Return identical, generic error messages and response timing regardless of whether the identifier itself is valid, and treat identifier enumeration as a security bug worth fixing even though it doesn't touch authentication.

## Revision questions

- Why is identification treated as logically separate from authentication?
- How can differing error messages leak valid usernames without breaking any password?
- Why does a stable, unique identifier matter for a system's downstream authorization decisions?
