---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Plaintext and ciphertext",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 388,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST: Cryptographic Standards and Guidelines",
      "url": "https://csrc.nist.gov/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Plaintext is the message as anyone can read it; ciphertext is that same message after a reversible transformation that should make it unreadable without the right key.

## Definition

Plaintext is the original, readable input to an encryption algorithm; ciphertext is its output — the scrambled result that should reveal nothing about the plaintext without the correct decryption key.

## Why it matters

Every cryptographic concept downstream (modes, keys, attacks) is defined in terms of this one pair — confusing or conflating the two is a common beginner mistake that makes everything else harder to reason about.

## Core concepts

- **One-way transformation, not**: encryption is meant to be reversible (with the key); this is what distinguishes it from hashing.
- **Ciphertext should look random**: a good cipher's output reveals no statistical pattern tying it back to the plaintext.
- **Length and structure can still leak**: even 'good' ciphertext can leak metadata (message length, timing) even when content itself is hidden.
- **The key is what makes it reversible**: ciphertext without the key should be computationally infeasible to reverse.

## How it works

1. Plaintext is fed into an encryption algorithm along with a key.
2. The algorithm transforms plaintext into ciphertext.
3. Ciphertext is stored or transmitted.
4. With the correct key, the algorithm reverses the transformation back to plaintext.

## Worked example

Encrypt the same short string twice with the same key and mode and compare the two ciphertexts — identical output both times, if the mode doesn't use a fresh nonce, demonstrates exactly why nonce/IV reuse is a real problem.

## Attack scenarios

Ciphertext that's unmistakably the same length as a known plaintext (e.g. 'YES' vs 'NO') can leak the answer through length alone, even if the content itself is perfectly encrypted.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Never assume ciphertext hides everything — length, timing, and metadata can still leak; pad or otherwise obscure these side channels where they matter.

## Revision questions

- What distinguishes encryption (reversible) from hashing (one-way)?
- Why can ciphertext length alone sometimes leak information?
- What makes ciphertext 'good' beyond just being unreadable at a glance?
