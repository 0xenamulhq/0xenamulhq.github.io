---
{
  "domain": "b15-cryptography",
  "subject": "Algorithms",
  "title": "AES",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 400,
  "prerequisites": [
    "symmetric-encryption"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "symmetric-encryption"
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

AES is the default answer to 'which symmetric cipher should I use' for good reason: it's been standardized, battle-tested for over two decades, and hardware-accelerated on nearly every modern CPU.

## Definition

The Advanced Encryption Standard: a symmetric block cipher operating on 128-bit blocks with 128/192/256-bit keys, standardized by NIST in 2001 after an open, multi-year public competition.

## Why it matters

AES underlies the overwhelming majority of real-world symmetric encryption — TLS, disk encryption, VPNs — which makes its correct use (mode of operation, key handling) far more practically important than understanding its internal round structure.

## Core concepts

- **Block cipher, fixed block size**: always operates on 128-bit blocks regardless of key size, which is why a mode of operation is needed to encrypt data of arbitrary length.
- **Key sizes**: AES-128, AES-192, AES-256 — more rounds and larger keys for higher security margins, at a small performance cost.
- **Mode of operation determines real-world security**: the same AES algorithm is secure in GCM and badly broken in ECB for most data — the mode, not the cipher, is usually where real vulnerabilities live.
- **AES-NI hardware acceleration**: dedicated CPU instructions make AES extremely fast on modern hardware, removing 'performance' as a reason to pick a weaker alternative.
- **Open, competitive standardization**: AES (originally Rijndael) won NIST's public competition over several other candidate ciphers, which is part of why it's so widely trusted today.

## How it works

1. Plaintext is split into 128-bit blocks (padded if needed).
2. Each block undergoes a fixed number of transformation rounds (10/12/14 depending on key size) using the key.
3. A mode of operation (GCM, CBC, etc.) defines how blocks relate to each other and to an IV/nonce.
4. The result is ciphertext of the same total length as the padded plaintext (plus mode-specific overhead like a GCM tag).

## Worked example

Encrypt a short message with `openssl enc -aes-256-gcm` locally, then decrypt it, paying attention to the IV/nonce the command generates and why it must never be reused with the same key.

## Attack scenarios

A legacy system that defaults to `AES/ECB/PKCS5Padding` (a surprisingly common default in some older Java libraries) remains vulnerable to pattern leakage in the ciphertext, regardless of using a 256-bit key.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Default to AES-GCM (authenticated encryption) over AES-CBC or AES-ECB, never reuse a nonce with the same key, and rely on hardware-accelerated, well-vetted library implementations rather than custom AES code.

## Revision questions

- Why does AES, a block cipher, need a mode of operation to encrypt arbitrary-length data?
- Why is ECB mode insecure for most real data despite using the same underlying cipher as GCM?
- What does AES-NI provide, and why does it remove 'speed' as a reason to avoid AES?
