---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Symmetric encryption",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 389,
  "prerequisites": [
    "plaintext-and-ciphertext"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "plaintext-and-ciphertext"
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
      "title": "NIST FIPS publications",
      "url": "https://csrc.nist.gov/publications/fips",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Symmetric encryption uses one shared key for both locking and unlocking — fast and simple, as long as both sides can get that one key to each other safely in the first place.

## Definition

An encryption scheme (AES, ChaCha20) where the same secret key encrypts and decrypts data, requiring both parties to possess that identical key beforehand.

## Why it matters

It's the workhorse of bulk data encryption (far faster than asymmetric encryption for large amounts of data) and underlies TLS's actual data transfer, disk encryption, and most VPNs — but it only works if the shared key itself stays secret.

## Core concepts

- **One shared secret key**: both encryption and decryption use the identical key.
- **Speed**: orders of magnitude faster than asymmetric encryption for bulk data, which is why TLS uses asymmetric crypto only to set up a symmetric session key.
- **The key-distribution problem**: how do two parties who've never met get the same secret key to each other securely? (This is exactly what key exchange and asymmetric crypto solve.)
- **Block vs stream ciphers**: AES (block) vs ChaCha20 (stream) — different internal structures, same symmetric-key principle.
- **Mode of operation matters as much as the algorithm**: the same algorithm can be secure or broken depending on how it's applied (see cryptographic implementation vulnerabilities).

## How it works

1. Both parties obtain the same secret key through some secure channel.
2. The sender encrypts plaintext with the key, producing ciphertext.
3. Ciphertext is transmitted or stored.
4. The receiver decrypts it using the same key to recover the plaintext.

## Worked example

Encrypt a short message locally with AES using a key you generate, then decrypt it with the same key to confirm the round trip — then try decrypting with a slightly different key to see it fail completely rather than partially.

## Attack scenarios

Two services sharing a single long-lived symmetric key with no rotation mean that if the key ever leaks once, every piece of data it ever encrypted (past and future, until rotation) is retroactively exposed.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use well-vetted algorithms (AES, ChaCha20) in authenticated modes, rotate keys periodically, and solve key distribution via established key-exchange protocols rather than ad hoc sharing.

## Revision questions

- Why is symmetric encryption much faster than asymmetric for bulk data?
- What's the key-distribution problem, and what commonly solves it?
- Why does key rotation matter even if a key hasn't (as far as you know) leaked?
