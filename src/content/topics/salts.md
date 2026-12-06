---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Salts",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 393,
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
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

A salt turns 'two users with the same password' into 'two completely different stored hashes', which is exactly what stops an attacker from cracking every matching password in a database at once.

## Definition

A random value generated per-record and combined with a password (or other input) before hashing, stored alongside the hash, so that identical inputs produce different stored hashes and precomputed attacks (rainbow tables) become useless.

## Why it matters

Without a salt, every user with the password 'password123' produces the identical hash, so cracking one instantly cracks all of them, and a precomputed rainbow table attack becomes practical against the whole database at once.

## Core concepts

- **Per-record, not per-application**: each password gets its own unique, random salt — a single shared salt for the whole app defeats the purpose.
- **Not secret**: a salt is stored in plaintext alongside the hash; its job is uniqueness, not secrecy (that's what a pepper, a separate concept, is for).
- **Defeats rainbow tables**: precomputed hash tables become useless once every password's hash depends on a unique salt too.
- **Doesn't slow down cracking on its own**: a salt stops *shared* precomputation across many accounts; it doesn't make brute-forcing one specific salted hash any slower — that's what a KDF's work factor is for.
- **Must be unique per record**: reusing the same salt across users reintroduces exactly the vulnerability salting is meant to prevent.

## How it works

1. A unique, random salt is generated for each new password.
2. The salt is combined with the password before hashing (typically as input to a KDF).
3. Both the salt and the resulting hash are stored.
4. On login, the stored salt is retrieved, combined with the submitted password, re-hashed, and compared.

## Worked example

Hash the same string twice using two different random salts and confirm the two resulting hashes are completely different, then explain in your own words why that alone defeats a rainbow-table attack against this record.

## Attack scenarios

A legacy system storing `SHA256(password)` with no salt at all is vulnerable to any of the many freely available rainbow tables covering common passwords, cracking a large fraction of real-world password databases almost instantly.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Always use a unique, cryptographically random salt per password, generated and stored by a well-vetted password-hashing library (bcrypt/scrypt/Argon2) rather than implemented by hand.

## Revision questions

- Why does a salt need to be unique per record rather than shared across the whole application?
- Why doesn't a salt, on its own, slow down cracking a single specific password hash?
- What's the difference between a salt (stored openly) and a pepper (kept secret)?
