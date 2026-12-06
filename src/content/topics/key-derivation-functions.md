---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Key derivation functions",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 394,
  "prerequisites": [
    "hash-functions",
    "salts"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "hash-functions",
    "salts"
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

A KDF deliberately makes computing a hash slow and expensive, on purpose, because for passwords the goal isn't speed — it's making an attacker's brute-force guessing as costly as possible.

## Definition

A function (bcrypt, scrypt, Argon2, PBKDF2) specifically designed to derive a cryptographic key (or password hash) from an input while being deliberately slow and resource-intensive, to make brute-force and GPU/ASIC-accelerated attacks impractically expensive.

## Why it matters

A fast general-purpose hash function (SHA-256) is the wrong tool for password storage specifically because it's fast — the same property that makes it great for file integrity checks makes it terrible for resisting password-cracking at scale.

## Core concepts

- **Deliberate slowness (work factor)**: a tunable cost parameter that can be increased as hardware gets faster, keeping cracking cost roughly constant over time.
- **Memory-hardness**: Argon2/scrypt specifically also require large amounts of memory, which blunts GPU/ASIC acceleration (cheap on compute, expensive on memory bandwidth).
- **Built-in salting**: modern password KDFs (bcrypt, Argon2) handle salt generation and storage as part of their standard output format.
- **Not just for passwords**: KDFs are also used to derive encryption keys from a master secret or passphrase, not only for storing login credentials.
- **Choosing a work factor**: too low and it's crackable too fast; too high and legitimate logins become slow — tuned to a target verification time on current hardware.

## How it works

1. A password (or master secret) is fed into the KDF along with a salt.
2. The KDF applies many deliberately expensive rounds of computation (and, for memory-hard KDFs, large memory allocation).
3. The output is the derived key or password hash, stored alongside the salt and work-factor parameters.
4. On verification, the same KDF and parameters are applied to the submitted password and compared.

## Worked example

Hash the same password with SHA-256 and with bcrypt locally and time both operations — the dramatic difference in speed is the entire point, and it's exactly that difference that makes offline cracking so much harder against the bcrypt hash.

## Attack scenarios

A system still storing passwords with a single round of unsalted MD5 or SHA-1 is, relative to one using Argon2id, many orders of magnitude cheaper for an attacker to crack offline per password once the database leaks.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a modern, memory-hard password KDF (Argon2id preferred, bcrypt/scrypt acceptable), tune the work factor to current hardware, and never use a fast general-purpose hash function for password storage.

## Revision questions

- Why is a fast hash function (SHA-256) a poor choice specifically for password storage?
- What does 'memory-hard' mean, and why does it blunt GPU-based cracking specifically?
- Why does a KDF's work factor need periodic re-tuning rather than being set once?
