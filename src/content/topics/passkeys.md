---
{
  "domain": "b16-identity-and-access-management",
  "subject": "Core concepts",
  "title": "Passkeys",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 417,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "passwordless-authentication"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "FIDO Alliance: Passkeys",
      "url": "https://fidoalliance.org/passkeys/",
      "kind": "official"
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

A passkey is a WebAuthn credential wearing a friendlier name: the private key never leaves your device, and logging in proves possession of it without ever typing or transmitting a shared secret.

## Definition

A phishing-resistant, public-key-based login credential (built on the WebAuthn/FIDO2 standard) stored on a user's device or synced via a platform's cloud keychain, replacing passwords with a cryptographic key pair bound to the specific website or app it was created for.

## Why it matters

Passkeys are the most significant mainstream push against password-based credential theft in years — major platforms (Apple, Google, Microsoft) now support them broadly, and understanding their origin-binding property is what explains why they resist phishing in a way password managers alone never fully could.

## Core concepts

- **Origin binding**: a passkey created for `example.com` simply cannot be used to authenticate to a look-alike phishing domain — the browser enforces this at the protocol level, not just as a user-education guideline.
- **Device-bound vs synced passkeys**: some implementations keep the key strictly on one device (hardware-bound, like a security key); others sync it across a user's devices via a cloud keychain (convenient, with a different threat model for cloud-account compromise).
- **No shared secret transmitted ever**: unlike a password, nothing exchanged during login could be phished, reused, or stuffed, because there's no secret value in the exchange at all — only a signature.
- **Discoverable credentials**: modern passkeys can let a user log in by just selecting their account, with no separate username step, further streamlining the experience.
- **Recovery is the open problem**: losing all devices holding a synced passkey, or revoking a compromised passkey from an account, is where most real-world passkey implementations are still maturing.

## How it works

1. A user registers a passkey with a service; a key pair is generated bound to that exact origin.
2. The private key stays on the device (or synced keychain); the public key is sent to the service.
3. On login, the service sends a challenge; the device signs it, but only for requests matching the origin it was created for.
4. The service verifies the signature against the stored public key and grants access.

## Worked example

Set up a passkey on a service you use and attempt (in a safe, controlled way) to understand what happens if you try to use that same browser's saved credential on a slightly different-looking domain — the origin check should visibly block it.

## Attack scenarios

A security team migrating high-value accounts to passkeys specifically to eliminate credential-stuffing and phishing risk still needs a hardened account-recovery path, because a weak 'passkey not available, verify by email instead' fallback reintroduces exactly the risk the migration was meant to remove.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer passkeys over passwords where platform support allows, treat account recovery flows with the same security scrutiny as the primary login, and understand whether your deployment uses device-bound or synced passkeys for the correct threat model.

## Revision questions

- Why can't a passkey created for one origin be used on a look-alike phishing domain?
- What's the tradeoff between device-bound and synced passkeys?
- Why does account recovery remain the hardest unsolved problem in passkey deployments?
