---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "Diffie-Hellman",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 398,
  "prerequisites": [
    "key-exchange"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "key-exchange"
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
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Diffie-Hellman was the first published method letting two strangers agree on a shared secret in full view of an eavesdropper — the idea that made modern key exchange possible at all.

## Definition

A key-exchange algorithm where two parties each pick a private exponent, exchange public values computed via modular exponentiation over an agreed group, and independently compute the same shared secret — without ever transmitting that secret itself.

## Why it matters

Diffie-Hellman (and its elliptic-curve variant, ECDH) is the key-exchange mechanism most TLS connections still use today to establish a session key, and understanding its math is what makes 'forward secrecy' a concrete, checkable property rather than a buzzword.

## Core concepts

- **Modular exponentiation**: the one-way-ish operation (easy to compute forward, hard to reverse without the private exponent) the whole scheme rests on.
- **Public parameters, agreed in advance**: a shared prime and generator, known to everyone including an attacker, with no security impact from their disclosure.
- **Ephemeral vs static DH**: ephemeral (DHE/ECDHE) generates a fresh key pair per session, giving forward secrecy; static reuses the same key pair, which doesn't.
- **Vulnerable to MITM without authentication**: DH alone proves nothing about identity — TLS layers certificate-based authentication on top specifically to close this gap.
- **Elliptic-curve variant (ECDH)**: same idea, smaller keys, faster computation — what most modern TLS actually uses.

## How it works

1. Both parties agree on public parameters (a prime p and generator g).
2. Each independently picks a private random exponent.
3. Each computes a public value (g^private mod p) and sends it to the other.
4. Each combines their own private exponent with the other's public value to compute the identical shared secret.

## Worked example

Work through a toy numeric example with small numbers (p=23, g=5) by hand, computing each side's public value and confirming both arrive at the same final shared secret.

## Attack scenarios

A TLS server configured to only support static (non-ephemeral) Diffie-Hellman cipher suites loses forward secrecy: if its long-term key is ever compromised, every past session recorded by an eavesdropper becomes retroactively decryptable.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer ephemeral variants (DHE/ECDHE) for forward secrecy, use well-vetted standard groups rather than custom parameters, and always pair with certificate-based authentication to prevent MITM.

## Revision questions

- Why can two parties compute the same secret without ever transmitting it?
- What's the practical difference between ephemeral and static Diffie-Hellman?
- Why does Diffie-Hellman need to be paired with authentication in protocols like TLS?
