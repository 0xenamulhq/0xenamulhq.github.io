---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Hash functions",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 392,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "salts",
    "key-derivation-functions",
    "mac-and-hmac",
    "sha-256"
  ],
  "written": true,
  "lastReviewed": "2026-12-03",
  "commands": [
    "sha256sum",
    "openssl"
  ],
  "tools": [],
  "roles": [
    "security-analyst",
    "soc-analyst",
    "application-security-engineer"
  ],
  "references": [
    {
      "title": "NIST Hash Functions project",
      "url": "https://csrc.nist.gov/projects/hash-functions",
      "kind": "standard"
    },
    {
      "title": "OWASP Password Storage Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
      "kind": "official"
    }
  ]
}
---
## Definition

A cryptographic hash function turns input of any length into a fixed-length output called a digest. The same input always gives the same digest, and the process is designed to be one-way.

## Why it matters

Hashes check file integrity, identify malware samples, build digital signatures and store password verifiers. Misusing them, for example storing passwords with a fast plain hash, is a common security flaw.

## Core concepts

- **Deterministic**: same input, same digest.
- **Preimage resistance**: given a digest, it should be infeasible to find an input that produces it.
- **Second-preimage resistance**: given one input, it should be infeasible to find another with the same digest.
- **Collision resistance**: it should be infeasible to find any two inputs with the same digest.
- **Avalanche effect**: a tiny change in input changes the digest completely.
- **Not encryption**: a hash cannot be reversed to recover the data, and there is no key.

## How it works

Most hashes process the input in blocks, mixing each block into an internal state, then output the final state. SHA-256 outputs 256 bits (64 hex characters).

```text
$ printf 'hello' | sha256sum
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824  -
```

Changing one letter produces an unrelated digest. MD5 and SHA-1 are broken for collision resistance and should not be used where an attacker could craft inputs.

## Attack scenarios

- **Offline guessing**: an attacker with a stolen table of password hashes tries many guesses per second. Fast hashes make this cheap.
- **Rainbow tables**: precomputed hash lookups defeat unsalted hashes.
- **Collision attacks** on MD5 or SHA-1 let someone create two different files with the same digest.
- **Length extension** affects naive constructions like `hash(secret || message)` on some hash families.

## Defences

- Store passwords with a slow, salted password hash such as Argon2id, bcrypt or scrypt, never a plain SHA-256.
- Use SHA-256 or SHA-3 for integrity, and HMAC when a secret key is involved.
- Verify downloads against hashes published over a trusted channel.
- Retire MD5 and SHA-1 for security uses.

## Practical exercises

1. Hash a file with `sha256sum`, change one byte, and compare.
2. Explain why hashing the same password twice gives the same digest, and how a salt changes that.

## Revision questions

1. What is the difference between a hash and encryption?
2. Why is SHA-256 alone a poor way to store passwords?
3. Which property does a collision attack break?
