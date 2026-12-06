---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Digital signatures",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 395,
  "prerequisites": [
    "hash-functions",
    "asymmetric-encryption"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "hash-functions",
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
      "title": "NIST FIPS publications",
      "url": "https://csrc.nist.gov/publications/fips",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

A digital signature does for a message what a handwritten signature only pretends to do: it mathematically proves who sent it and that not a single bit has changed since.

## Definition

A cryptographic mechanism using a private key to produce a signature over a message's hash, which anyone holding the corresponding public key can verify — proving both the message's authenticity (who signed it) and integrity (it hasn't been altered).

## Why it matters

Code signing, TLS certificate chains, and signed software updates all rely on digital signatures to let a recipient trust that something genuinely came from the claimed source and wasn't tampered with in transit — forging one without the private key should be computationally infeasible.

## Core concepts

- **Sign the hash, not the message directly**: the message is hashed first, then the hash is signed — more efficient, and what's actually verified is message integrity via that hash.
- **Private key signs, public key verifies**: the reverse direction of asymmetric encryption's typical usage.
- **Non-repudiation**: in principle, only the private-key holder could have produced a valid signature, so they can't credibly deny having signed it (assuming key secrecy held).
- **Signature ≠ encryption**: a signed message isn't necessarily confidential — signing proves authorship/integrity, encryption provides confidentiality; a message can be one, the other, or both.
- **Signature verification failure must hard-fail**: software that logs a signature-verification failure but proceeds anyway defeats the entire purpose of signing.

## How it works

1. The sender hashes the message.
2. The sender encrypts (signs) that hash using their private key, producing the signature.
3. The message, its signature, and the sender's public key (or certificate) are sent together.
4. The recipient hashes the received message independently, decrypts the signature with the public key, and compares the two hashes.

## Worked example

Generate a key pair, sign a short text file locally, then modify even a single character of the file and attempt to verify the (now-stale) signature against the modified file — observe the verification fail completely rather than partially.

## Attack scenarios

A software update mechanism that downloads a signed package but only *warns* (rather than refusing) on a signature-verification failure effectively has no signature verification at all, since an attacker's unsigned or mis-signed malicious update still gets installed.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Always hard-fail on signature verification failure (never a warning-and-continue), protect the private signing key as a top-tier secret (HSM where feasible), and rotate/revoke signing keys with the same discipline as any other private key.

## Revision questions

- Why is the hash signed rather than the full message directly?
- What does 'non-repudiation' mean in the context of digital signatures?
- Why must a signature-verification failure hard-fail rather than just log a warning?
