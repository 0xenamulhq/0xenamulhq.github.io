---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "RSA",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 399,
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
  "commands": [
    "openssl"
  ],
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
  "lastReviewed": "2026-12-07"
}
---
## In plain words

RSA's security rests on one simple asymmetry: multiplying two large primes together is fast, but factoring the product back into those primes is, for sufficiently large numbers, computationally infeasible with current methods.

## Definition

An asymmetric algorithm whose key pairs are derived from the product of two large prime numbers, usable for both encryption and digital signatures, with security resting on the practical difficulty of factoring that product.

## Why it matters

RSA remains widely deployed in TLS certificates, SSH keys, and code signing, so recognising its key-size requirements and common implementation pitfalls (padding, key reuse) is directly relevant to reviewing real systems.

## Core concepts

- **Key generation from large primes**: the public/private key pair is mathematically derived from two large, randomly chosen primes.
- **Factoring is the hard problem**: security depends on factoring the product of those primes staying computationally infeasible — which is why key size (2048-bit minimum today, 3072+ recommended) matters so much.
- **Padding schemes matter enormously**: 'textbook RSA' with no padding is insecure; OAEP (encryption) and PSS (signatures) are the modern, safe padding schemes — picking the wrong one is a classic implementation bug.
- **Slower than elliptic-curve alternatives**: at equivalent security levels, RSA keys are much larger and operations much slower than ECC, which is why ECC has gained ground for new deployments.
- **Quantum-vulnerable**: a sufficiently large quantum computer running Shor's algorithm would break RSA's underlying hard problem — part of why post-quantum cryptography research exists.

## How it works

1. Two large random primes are generated and multiplied together to form the modulus.
2. Public and private exponents are derived mathematically from that modulus and the chosen primes.
3. The public key (modulus + public exponent) is shared; the private key (modulus + private exponent) stays secret.
4. Encryption/signing operations use modular exponentiation with the relevant key.

## Worked example

Generate a 2048-bit RSA key pair locally with `openssl genrsa`, inspect the public key with `openssl rsa -text`, and note the modulus size directly reflects the key's claimed security strength.

## Attack scenarios

A system still issuing 1024-bit RSA keys, or using textbook (unpadded) RSA encryption, is vulnerable to well-documented factoring and padding-oracle attacks respectively, regardless of how carefully everything else in the system is built.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use at least 2048-bit (ideally 3072+) RSA keys, always use proper padding (OAEP/PSS, never textbook RSA), and plan a migration path toward post-quantum algorithms for long-lived secrets.

## Revision questions

- Why does RSA's security depend on factoring difficulty specifically?
- Why is 'textbook RSA' (no padding) considered insecure even though the math is sound?
- Why is RSA considered quantum-vulnerable while some other cryptographic primitives are more quantum-resistant?
