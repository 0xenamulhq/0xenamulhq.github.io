---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "ChaCha20",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 401,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [
    "openssl"
  ],
  "tools": [],
  "references": [
    {
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    },
    {
      "title": "RFC 8439: ChaCha20 and Poly1305",
      "url": "https://www.rfc-editor.org/rfc/rfc8439",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

ChaCha20 was designed specifically to be fast and secure in software alone, without needing the dedicated hardware acceleration that makes AES fast on most modern CPUs.

## Definition

A stream cipher, paired with the Poly1305 MAC as ChaCha20-Poly1305, standardized in RFC 8439, widely used as the alternative to AES-GCM in TLS and mobile/IoT contexts where hardware AES acceleration isn't available.

## Why it matters

On devices without AES-NI (many mobile and embedded processors), ChaCha20 significantly outperforms AES in pure software, which is why major browsers and mobile OSes support it as a first-class TLS cipher alongside AES-GCM.

## Core concepts

- **Stream cipher, not block cipher**: generates a keystream XORed with plaintext, rather than operating on fixed blocks — no padding needed.
- **Designed for software performance**: avoids the lookup-table-based operations that make some software AES implementations vulnerable to cache-timing side channels.
- **Paired with Poly1305 for authentication**: ChaCha20-Poly1305 is an authenticated-encryption construction, directly comparable to AES-GCM.
- **Nonce reuse is just as catastrophic as with AES**: the same 'never reuse a nonce with the same key' rule applies, with similarly severe consequences if violated.
- **Widely adopted as a TLS 1.3 cipher suite**: offered as an alternative to AES-GCM, often preferred by default on mobile clients.

## How it works

1. A 256-bit key and a nonce are fed into the ChaCha20 core function.
2. The core function generates a pseudorandom keystream.
3. Plaintext is XORed with the keystream to produce ciphertext.
4. Poly1305 computes an authentication tag over the ciphertext, completing authenticated encryption.

## Worked example

Compare AES-256-GCM and ChaCha20-Poly1305 encryption speed locally for the same data on your own machine, and note whether your CPU has AES-NI support (`grep aes /proc/cpuinfo` on Linux) as part of explaining any difference you see.

## Attack scenarios

A mobile app relying on software-only AES-GCM on a low-end device without AES-NI can suffer meaningfully worse battery life and latency than the same app using ChaCha20-Poly1305 — a real-world reason the 'best' algorithm choice depends on the deployment target.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Choose ChaCha20-Poly1305 or AES-GCM based on hardware acceleration availability rather than by habit, and apply the same nonce-uniqueness discipline required for any stream cipher or counter-mode block cipher.

## Revision questions

- Why was ChaCha20 specifically designed to avoid cache-timing side channels?
- What's the practical deployment reason to prefer ChaCha20 over AES-GCM on some devices?
- Why is nonce reuse just as dangerous for ChaCha20 as for AES-GCM?
