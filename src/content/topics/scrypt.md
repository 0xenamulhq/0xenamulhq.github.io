---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "scrypt",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 405,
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
      "title": "RFC 7914: scrypt PBKDF",
      "url": "https://www.rfc-editor.org/rfc/rfc7914",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

scrypt was the first widely-used password KDF to deliberately demand a lot of memory, not just CPU time, specifically to blunt the advantage GPUs and custom ASICs have at pure parallel computation.

## Definition

A memory-hard key-derivation function (RFC 7914) that requires large amounts of RAM in addition to CPU time, making it significantly more expensive to parallelize on GPUs or custom hardware than CPU-only functions like bcrypt.

## Why it matters

GPUs and ASICs are extremely good at running billions of cheap, parallel, memory-light computations (exactly what password cracking needs) — scrypt's memory requirement directly attacks that advantage by making each parallel attempt expensive in a resource GPUs have far less of, relative to CPUs.

## Core concepts

- **Memory-hardness**: the core innovation — tunable memory cost (N parameter) alongside the usual CPU-time cost.
- **Three tunable parameters**: N (CPU/memory cost), r (block size), p (parallelization), which interact in ways that require care to tune correctly.
- **Originally designed for a cryptocurrency context (Litecoin)**: scrypt's memory-hardness was specifically chosen there to resist ASIC mining, the same property that helps against password-cracking ASICs.
- **More complex to tune correctly than bcrypt**: three interacting parameters versus bcrypt's single cost factor means misconfiguration is easier.
- **Predecessor to Argon2**: scrypt pioneered memory-hardness for password hashing; Argon2 (the winner of the Password Hashing Competition) refined the idea further.

## How it works

1. A password and salt are fed into the function along with N, r, and p parameters.
2. The function allocates a large memory buffer and performs memory-intensive mixing operations proportional to N.
3. CPU-bound operations are interleaved with the memory-hard steps.
4. The final derived key/hash is output, encoding the parameters used alongside it.

## Worked example

Read scrypt's three parameters (N, r, p) in a library's documentation and work out, in plain arithmetic, roughly how much memory a given N and r combination would require — the kind of back-of-envelope check worth doing before deploying any memory-hard KDF.

## Attack scenarios

A server that deploys scrypt with memory parameters sized for a decade-old machine, without revisiting them, has a password-hashing scheme that's barely more memory-hard in practice than a much simpler function, because the 'hardness' is relative to the hardware budget it was tuned against.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Tune N/r/p to a target verification time and memory budget on current server hardware, document the reasoning for chosen parameters, and prefer Argon2id for new deployments where there's no strong existing reason to use scrypt specifically.

## Revision questions

- Why does memory-hardness specifically target GPU/ASIC cracking advantages?
- What are scrypt's three tunable parameters, at a high level?
- Why might a security review flag an old, unreviewed scrypt parameter configuration even if the algorithm choice itself is sound?
