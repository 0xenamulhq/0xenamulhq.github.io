---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "Key exchange",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 397,
  "prerequisites": [
    "asymmetric-encryption"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "asymmetric-encryption"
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
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Key exchange solves the problem of two people agreeing on a shared secret while an eavesdropper listens to literally every word they say to each other — and does it through math, not secrecy of the conversation itself.

## Definition

A protocol (classically Diffie-Hellman, now often its elliptic-curve variant ECDH) allowing two parties to derive a shared secret key over a public, potentially eavesdropped channel, without ever transmitting that secret itself.

## Why it matters

This is precisely what makes TLS possible between two parties who've never met and share no prior secret — the session key that eventually encrypts your actual traffic is established via key exchange, even though the handshake itself happens in full view of any network observer.

## Core concepts

- **The shared secret is never transmitted**: only public values are exchanged; the actual shared secret is computed independently by each side.
- **Forward secrecy**: using a fresh, ephemeral key exchange for each session means a compromised long-term key doesn't retroactively expose past session keys — a major reason modern TLS uses ephemeral Diffie-Hellman.
- **Vulnerable to man-in-the-middle without authentication**: key exchange alone proves nothing about *who* you're exchanging keys with — that's why TLS layers certificate-based authentication on top of it.
- **Elliptic-curve variants (ECDH)**: achieve equivalent security with much smaller key sizes and faster computation than classic Diffie-Hellman.
- **One-time use per session, typically**: a fresh key exchange per session is what delivers forward secrecy; reusing the same exchange output across many sessions weakens that guarantee.

## How it works

1. Each party generates a private value and derives a corresponding public value.
2. The public values are exchanged openly over the network.
3. Each party combines their own private value with the other party's public value.
4. Both sides arrive at the identical shared secret, despite never transmitting it directly.

## Worked example

Read through a worked numerical example of classic Diffie-Hellman with small numbers (widely available in introductory crypto material) and verify by hand that both parties really do compute the same shared value from only the exchanged public numbers.

## Attack scenarios

A TLS configuration using only static (non-ephemeral) key exchange means that if the server's long-term private key is ever compromised, an attacker who recorded encrypted traffic years earlier can retroactively decrypt all of it — exactly what forward secrecy via ephemeral key exchange is designed to prevent.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer ephemeral key-exchange modes (ECDHE) for forward secrecy, always pair key exchange with authentication (certificates) to prevent man-in-the-middle, and use elliptic-curve variants for efficiency at equivalent security levels.

## Revision questions

- Why can two parties derive the same shared secret without ever transmitting it?
- What is forward secrecy, and why does ephemeral key exchange provide it while static key exchange doesn't?
- Why is authentication (e.g. via certificates) necessary in addition to key exchange, not a replacement for it?
