---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "Argon2",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 406,
  "prerequisites": [
    "key-derivation-functions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "key-derivation-functions"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "IETF RFC Editor",
      "url": "https://www.rfc-editor.org/",
      "kind": "standard"
    },
    {
      "title": "RFC 9106: Argon2 Memory-Hard Function",
      "url": "https://www.rfc-editor.org/rfc/rfc9106",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

Argon2 is the current, purpose-built answer to 'what should new systems use for password hashing' — it won an open competition specifically judged on resisting the exact attacks bcrypt and scrypt were designed against, a decade later with more lessons learned.

## Definition

The winner of the 2015 Password Hashing Competition (standardized as RFC 9106), a memory-hard key-derivation function with three variants (Argon2d, Argon2i, Argon2id) tuned for different threat models, with Argon2id recommended as the general-purpose default.

## Why it matters

Being purpose-designed and openly competition-judged specifically for password hashing (rather than adapted from a cipher, like bcrypt, or from a different original context, like scrypt) gives Argon2 the strongest current security argument of the three major password KDFs.

## Core concepts

- **Three variants for different threats**: Argon2d (maximizes GPU/ASIC resistance, some side-channel risk), Argon2i (side-channel resistant, slightly less GPU-resistant), Argon2id (hybrid, the recommended default for most applications).
- **Three tunable costs**: memory (how much RAM), iterations (time cost), and parallelism (threads) — all independently adjustable.
- **Purpose-built, not adapted**: designed from scratch specifically for password hashing, unlike bcrypt (Blowfish-derived) or scrypt (general KDF).
- **Current best-practice default**: OWASP's current cheat sheet recommends Argon2id first among password-hashing options for new systems.
- **Still requires sane parameter choices**: like scrypt, Argon2's security in practice depends on choosing memory/time/parallelism parameters appropriate to actual server hardware and user-experience latency budgets.

## How it works

1. A password, salt, and the chosen variant/parameters (memory, iterations, parallelism) are supplied.
2. The algorithm fills a large memory array and repeatedly mixes it according to the chosen variant's access pattern.
3. Computation runs for the configured number of iterations across the allocated memory.
4. The resulting hash, along with its parameters, is encoded into a single stored string.

## Worked example

Hash the same password with Argon2id using two different memory settings (e.g. 19 MiB vs 64 MiB, per OWASP's current guidance) and time both, to see the direct tradeoff between hashing cost and the memory budget your server can actually spare per concurrent login.

## Attack scenarios

A high-traffic authentication service that sets Argon2's memory cost far too high for its concurrent login volume can inadvertently create its own denial-of-service condition, since every simultaneous login attempt now competes for a large, deliberately expensive memory allocation.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use Argon2id for new password-hashing implementations, follow current OWASP-recommended parameter baselines, and load-test chosen parameters against expected concurrent login volume, not just single-request latency.

## Revision questions

- Why is Argon2id typically recommended over Argon2d or Argon2i as a general-purpose default?
- What three costs does Argon2 let you tune independently?
- How could an overly aggressive Argon2 memory setting create an availability problem of its own?
