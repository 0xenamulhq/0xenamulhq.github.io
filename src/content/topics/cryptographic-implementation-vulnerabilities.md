---
{
  "domain": "b15-cryptography",
  "subject": "Implementation risks",
  "title": "Cryptographic implementation vulnerabilities",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "full",
  "order": 412,
  "prerequisites": [
    "aes",
    "rsa",
    "key-management"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "aes",
    "rsa",
    "key-management"
  ],
  "written": true,
  "depth": "deep",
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
    },
    {
      "title": "MITRE ATT&CK: record",
      "url": "https://attack.mitre.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

A cryptographic algorithm can be mathematically unbroken and the system built on it still be trivially broken — because almost every real-world crypto failure is an implementation mistake, not a flaw in the algorithm itself.

## Definition

Security weaknesses introduced not by the cryptographic algorithm's design but by how it's implemented and used: weak key generation, improper mode of operation, missing randomness, hardcoded secrets, and flawed protocol logic around otherwise-sound primitives.

## Why it matters

Nobody breaks AES itself in practice; they break the ECB mode it was used in, the hardcoded key it was given, or the predictable IV that was reused — understanding this class of bug is more valuable day-to-day than understanding the math of any individual algorithm.

## Mental model

The algorithm is the lock; the implementation is everything around it — where the key is kept, whether the same key opens every door, whether anyone checks the door was actually locked. Almost every real-world crypto break attacks the second thing, never the lock itself.

## Deep dive

This is why a security review of "crypto code" should spend most of its time on boring questions rather than cryptanalysis: where does this key come from (and is that source actually random)? Is this mode of operation appropriate for this data shape? Is there a MAC or AEAD tag, or is this encryption silently malleable? Nearly every famous real-world crypto vulnerability — from reused WEP IVs to hardcoded IoT device keys to padding-oracle attacks on unauthenticated CBC — is an answer to one of these boring questions going wrong, never a flaw in AES, RSA, or SHA-2 themselves.

## Whitebox: source to sink

```python
# Vulnerable: ECB mode, hardcoded key, no authentication
from Crypto.Cipher import AES
KEY = b"0123456789abcdef"  # hardcoded — visible to anyone with source/binary access
cipher = AES.new(KEY, AES.MODE_ECB)  # ECB leaks data patterns
ciphertext = cipher.encrypt(pad(plaintext))
# no MAC/tag — ciphertext can be tampered with undetected

# Fixed: random key from secure storage, authenticated encryption
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes
key = load_key_from_secrets_manager()          # never hardcoded
nonce = get_random_bytes(12)                    # fresh, random, never reused with this key
cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)
ciphertext, tag = cipher.encrypt_and_digest(plaintext)  # tag gives integrity + authenticity
```

## Practise this (labs, in order)

1. **PortSwigger**: labs touching padding oracles and insecure cryptographic storage: https://portswigger.net/web-security
2. Reproduce the "ECB penguin" effect yourself on any repetitive image file, locally, to see mode-of-operation weakness without touching any math.

## Chains

A hardcoded encryption key extracted from a decompiled mobile app or a public GitHub repo (secret-scanning territory) often turns "the data is encrypted at rest" into "the data is readable by anyone with the key," collapsing an entire confidentiality control in one step.

## Study real reports

**HackerOne Hacktivity**, search **"hardcoded key"**, **"ECB"**, **"cryptographic"**: https://hackerone.com/hacktivity

## Interview questions

1. Why does ECB mode leak information that CBC or GCM doesn't?
2. What's the practical difference between encryption and authenticated encryption?
3. Why is nonce/IV reuse often worse than it sounds?
## Core concepts

- **Weak/predictable key generation**: using a non-cryptographic random source (like `rand()` or system time) to generate keys or IVs.
- **Hardcoded secrets**: keys or passwords embedded directly in source code or config, visible to anyone with code access.
- **Wrong mode of operation**: ECB mode leaking pattern information in encrypted data (the classic 'ECB penguin' visual) when CBC/GCM should have been used.
- **IV/nonce reuse**: reusing an initialization vector or nonce with the same key, which can fully break confidentiality in several common modes.
- **Missing authentication (encrypt-without-MAC)**: encrypting data without integrity protection, allowing an attacker to tamper with ciphertext undetected (a padding-oracle-style attack class).

## How it works

1. Identify where and how a system generates cryptographic keys/IVs.
2. Identify which mode of operation is used and whether it's appropriate for the data (e.g. ECB vs GCM).
3. Check whether IVs/nonces are ever reused with the same key.
4. Check whether ciphertext integrity is verified (authenticated encryption) or purely confidentiality is attempted.
5. Check for hardcoded secrets in source, config, or binaries.

## Worked example

Encrypt the same repetitive image data with AES in ECB mode and view the resulting ciphertext as an image — the well-known 'ECB penguin' effect makes the mode's weakness visually unmistakable without any math.

## Attack scenarios

A mobile app that hardcodes its encryption key directly in the APK, discoverable with basic static analysis, offers effectively zero confidentiality regardless of how strong the underlying algorithm (AES-256, say) actually is.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use cryptographically secure random number generators for keys/IVs, use authenticated encryption modes (AES-GCM, ChaCha20-Poly1305), never hardcode secrets, and never reuse a nonce with the same key.

## Revision questions

- Why can a mathematically sound algorithm still be practically broken?
- What does ECB mode leak that CBC/GCM doesn't?
- Why is nonce reuse with the same key often catastrophic rather than just 'a bit weaker'?
