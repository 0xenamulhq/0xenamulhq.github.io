---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Asymmetric encryption",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 390,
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

Asymmetric encryption solves symmetric encryption's hardest problem — getting a shared secret to someone you've never met — by using a mathematically linked key pair instead of one shared secret.

## Definition

An encryption scheme (RSA, elliptic-curve cryptography) using a mathematically related key pair — a public key that can be shared openly for encrypting or verifying, and a private key that must stay secret for decrypting or signing.

## Why it matters

It underlies TLS's initial handshake, SSH authentication, and digital signatures precisely because it solves the key-distribution problem symmetric encryption can't: two parties who've never met can still establish secure communication.

## Core concepts

- **Key pairs, not one shared key**: a public key (shareable) and a private key (must stay secret), mathematically linked but computationally infeasible to derive one from the other.
- **Encrypt with public, decrypt with private**: anyone can encrypt a message to you using your public key; only you (holding the private key) can decrypt it.
- **Sign with private, verify with public**: the reverse direction proves authorship — only you could have produced a valid signature with your private key.
- **Much slower than symmetric encryption**: which is why real systems (TLS) use it only to establish a session, then switch to symmetric encryption for the actual data.
- **Private key compromise is catastrophic and often silent**: a leaked private key can be used to decrypt past traffic or forge signatures without any visible sign at the time of compromise.

## How it works

1. A key pair is generated: public key and private key.
2. The public key is shared openly; the private key is kept secret.
3. A sender encrypts a message using the recipient's public key.
4. Only the recipient, holding the matching private key, can decrypt it.

## Worked example

Generate an RSA or Ed25519 key pair locally, encrypt a short message to yourself using the public key, and decrypt it with the private key — then try decrypting with a different, unrelated private key to see it fail.

## Attack scenarios

A private key committed to a public GitHub repository (a surprisingly common real-world mistake) immediately and silently compromises everything that key pair was ever used to protect or sign, often long before anyone notices the exposure.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Protect private keys with strict access control and, where possible, hardware-backed storage (HSM/TPM), rotate key pairs periodically, and never transmit or commit a private key anywhere it could be exposed.

## Revision questions

- Why can anyone encrypt a message to you using only your public key?
- Why is asymmetric encryption too slow to use for bulk data transfer alone?
- What makes a private-key leak especially dangerous compared to most other secret leaks?
