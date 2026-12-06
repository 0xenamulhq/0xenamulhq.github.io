---
{
  "domain": "b15-cryptography",
  "subject": "PKI and TLS",
  "title": "Key management",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 411,
  "prerequisites": [
    "symmetric-encryption"
  ],
  "subtopics": [],
  "alsoIn": [
    "b13-cloud-security"
  ],
  "related": [
    "symmetric-encryption"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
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

An encryption algorithm's strength is irrelevant if the key protecting it is weak, exposed, never rotated, or impossible to revoke — key management is where most of the real-world risk in 'we encrypt our data' actually lives.

## Definition

The full lifecycle discipline around cryptographic keys: secure generation, storage, distribution, rotation, and eventual destruction or revocation — distinct from the cryptographic algorithms the keys are used with.

## Why it matters

A system that uses perfect, modern cryptography but generates keys with weak randomness, stores them in source code, or has no rotation or revocation process has effectively undermined all of that cryptography through key-management failures alone.

## Core concepts

- **Secure generation**: keys must come from a cryptographically secure random source, never a predictable or low-entropy one.
- **Secure storage**: hardware security modules (HSMs), cloud KMS services, or at minimum strict access-controlled secret stores — never source code or plaintext config files.
- **Rotation**: periodically replacing keys limits the damage window if a key is ever silently compromised without detection.
- **Revocation**: having a real, tested process to invalidate a key known or suspected to be compromised, and communicate that to everyone relying on it.
- **Key separation by purpose**: using different keys for different purposes (encryption vs signing, different environments) so one compromise doesn't cascade everywhere.

## How it works

1. A key is generated using a cryptographically secure random source.
2. It's stored in a secrets manager, HSM, or equivalent access-controlled system, never in source or plaintext config.
3. It's used for its intended purpose only, with access logged and limited to what actually needs it.
4. On a schedule or after suspected compromise, it's rotated or revoked, and dependents are migrated to the new key.

## Worked example

Search a codebase you've worked on (or a public sample project) for any hardcoded API key, encryption key, or credential checked into source — a surprisingly common and easily searchable finding — and note what rotating that specific key would require if it leaked today.

## Attack scenarios

An organisation that encrypts all its data with a single long-lived master key, stored in a config file alongside the application and never rotated, has built a system where a single config-file leak defeats every layer of encryption built on top of it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a dedicated secrets manager or KMS/HSM rather than config files or source code, rotate keys on a defined schedule, and maintain a tested revocation process for suspected compromise.

## Revision questions

- Why can strong cryptography still fail completely due to key-management mistakes alone?
- What's the risk of using one long-lived master key for everything, versus separating keys by purpose?
- Why does key rotation matter even for a key that hasn't shown any sign of compromise?
