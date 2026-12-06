---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "bcrypt",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 404,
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
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "bcrypt: original paper reference (via OWASP cheat sheet)",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

bcrypt was one of the first password-hashing functions to bake in deliberate slowness as a tunable parameter, rather than treating speed as a free benefit the way general-purpose hash functions do.

## Definition

A password-hashing function based on the Blowfish cipher, incorporating a built-in salt and a configurable 'cost factor' that exponentially increases computation time, designed specifically to resist brute-force and precomputation attacks.

## Why it matters

bcrypt remains one of the most widely deployed password-hashing functions in real applications (it's the default in many web frameworks), making its cost-factor tuning and known output-length limitation directly relevant to reviewing real authentication code.

## Core concepts

- **Built-in salt**: bcrypt's standard output format includes the salt, so implementers don't need to handle it separately.
- **Cost factor (work factor)**: a tunable exponent controlling how many rounds of key setup run — doubling the cost factor roughly doubles computation time.
- **72-byte password input limit**: a well-known bcrypt quirk — input beyond 72 bytes is silently ignored by the original algorithm, a detail worth knowing when reviewing implementations.
- **Not memory-hard**: unlike Argon2/scrypt, bcrypt's resource cost is purely CPU time, which makes it somewhat more GPU/ASIC-accelerable than memory-hard alternatives.
- **Battle-tested track record**: in wide use since 1999, with an unusually long history of public scrutiny for a password-hashing function.

## How it works

1. A password and a randomly generated salt are combined.
2. The Blowfish-based key setup runs for 2^cost rounds, where cost is the configured work factor.
3. The resulting hash, encoded together with the salt and cost factor, is stored as a single string.
4. On login, the stored cost factor and salt are extracted and the same computation is repeated for comparison.

## Worked example

Hash the same password locally with bcrypt at cost factors 10 and 14 and time both, to see directly how the cost factor trades off login latency against brute-force resistance.

## Attack scenarios

An application still using bcrypt with a cost factor configured for hardware from a decade ago is, relative to current recommended values, meaningfully weaker against present-day cracking hardware — cost factors need periodic review, not a 'set once' configuration.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use a cost factor tuned to a target verification time on current hardware (commonly 10-12+), be aware of the 72-byte input truncation, and consider Argon2 where memory-hardness against GPU/ASIC cracking is a priority.

## Revision questions

- What does bcrypt's cost factor actually control, mechanically?
- What's the well-known 72-byte limitation, and why does it matter for implementers?
- Why might Argon2 be preferred over bcrypt specifically against GPU-based cracking?
