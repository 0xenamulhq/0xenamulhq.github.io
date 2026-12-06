---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "MAC and HMAC",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 396,
  "prerequisites": [
    "hash-functions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "hash-functions"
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

A MAC answers a narrower, cheaper question than a digital signature: not 'who sent this and can they prove it to a third party,' just 'does this message match a secret both of us already share' — fast integrity checking between two parties who already trust each other.

## Definition

A Message Authentication Code is a short tag computed from a message and a shared secret key, verifying both integrity (the message wasn't altered) and authenticity (it came from someone holding the shared key) between two parties; HMAC is the standard construction built from a secure hash function (e.g. HMAC-SHA256).

## Why it matters

MACs are the integrity half of authenticated encryption (AES-GCM, ChaCha20-Poly1305) and the backbone of API request-signing schemes — without one, an attacker who can intercept traffic can tamper with ciphertext or a request body without detection, even if they can't read the content.

## Core concepts

- **Shared secret, both directions**: unlike a digital signature, both parties hold the same secret key, so a MAC alone doesn't give non-repudiation (either party could have produced a valid tag).
- **HMAC's specific construction**: designed to resist length-extension attacks that naive `hash(key + message)` constructions are vulnerable to — this is why HMAC exists rather than just hashing a concatenation.
- **Encrypt-then-MAC, not MAC-then-encrypt**: the generally recommended order when combining the two manually, to avoid subtle padding-oracle-style vulnerabilities (though authenticated modes like GCM handle this correctly by design).
- **Constant-time comparison**: verifying a MAC must use a constant-time comparison function, or a timing side-channel can let an attacker forge a valid tag byte by byte.
- **Used for API request signing**: many APIs (AWS SigV4, webhook signatures) use HMAC to let a receiver verify a request genuinely came from a holder of the shared secret.

## How it works

1. Both parties possess the same shared secret key.
2. The sender computes HMAC(key, message) and sends the message plus the resulting tag.
3. The receiver independently computes HMAC(key, received message) using the same key.
4. The receiver compares the two tags using constant-time comparison; a mismatch means tampering or an invalid source.

## Worked example

Compute HMAC-SHA256 over the same message with two different keys locally and compare the resulting tags, to see how a shared secret — not the message content — is what actually determines a valid tag.

## Attack scenarios

A webhook receiver that compares an incoming HMAC signature using a naive `==` string comparison (rather than a constant-time function) can, in principle, leak timing information that lets an attacker forge a valid signature byte by byte without ever knowing the shared secret.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use HMAC (never a naive hash-of-concatenation) for shared-secret message authentication, always compare tags in constant time, and prefer authenticated-encryption modes over manually combining separate encryption and MAC steps.

## Revision questions

- Why does HMAC exist instead of just hashing the key concatenated with the message?
- Why must MAC verification use constant-time comparison?
- What's one real-world use of HMAC for API request signing?
