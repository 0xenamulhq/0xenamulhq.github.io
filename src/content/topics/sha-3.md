---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "SHA-3",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 403,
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
      "title": "NIST FIPS publications",
      "url": "https://csrc.nist.gov/publications/fips",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

SHA-3 isn't a patch on SHA-2 — it's a structurally different hash function, standardized specifically as an independent backup in case a future weakness were ever found in SHA-2's design.

## Definition

The newest member of the Secure Hash Algorithm family, based on the Keccak sponge construction (structurally unrelated to SHA-1/SHA-2's Merkle-Damgård design), standardized by NIST in 2015 following an open public competition.

## Why it matters

Having a structurally independent hash standard matters for long-term cryptographic resilience: if a future cryptanalytic breakthrough ever threatened SHA-2's Merkle-Damgård construction specifically, SHA-3's different internal structure wouldn't automatically share that weakness.

## Core concepts

- **Sponge construction**: absorbs input and squeezes out output via a different internal mechanism than SHA-2's compression-function chaining.
- **Structurally independent from SHA-2**: chosen partly *because* it doesn't share SHA-2's design, for cryptographic diversity.
- **Variable-length output (SHAKE)**: SHA-3's extendable-output functions (SHAKE128/256) can produce a digest of any requested length, unlike fixed-size SHA-256.
- **Not yet as widely deployed as SHA-2**: despite being standardized since 2015, SHA-256 remains far more common in existing protocols and tooling.
- **Open competition origin**: like AES, selected through a multi-year public NIST competition (the winning design was originally called Keccak).

## How it works

1. Input is absorbed into a large internal state via the sponge construction.
2. The state is repeatedly permuted using a fixed internal function.
3. Output is 'squeezed' from the state in blocks until the desired digest length is produced.
4. For SHAKE variants, squeezing can continue to produce an output of any requested length.

## Worked example

Compute both a SHA-256 and a SHA3-256 digest of the same short input and compare digest lengths and tooling support in whatever library you're using, noting that SHA-3's structural difference is invisible from the output format alone.

## Attack scenarios

A protocol designer choosing between SHA-256 and SHA3-256 today is mostly choosing between 'wider deployment and tooling support' versus 'structural diversity as a hedge' — both are currently considered cryptographically strong.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer SHA-2 (SHA-256) for broad compatibility in most current systems, and consider SHA-3 specifically where structural diversity from Merkle-Damgård constructions is a deliberate design goal.

## Revision questions

- Why does SHA-3's structural difference from SHA-2 matter, given both are currently considered secure?
- What's a sponge construction, at a high level?
- What does SHAKE provide that fixed-digest SHA-256 doesn't?
