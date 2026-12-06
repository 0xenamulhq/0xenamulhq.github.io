---
{
  "domain": "b15-cryptography",
  "subject": "Basics",
  "title": "Public and private keys",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 391,
  "prerequisites": [
    "asymmetric-encryption"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "asymmetric-encryption"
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
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

The public key is the padlock you hand out to anyone; the private key is the one physical key that opens every padlock you've ever handed out — lose it, and every lock becomes meaningless.

## Definition

In an asymmetric key pair, the public key is distributed openly and used to encrypt data to, or verify signatures from, its owner; the private key is kept strictly secret by that owner and used to decrypt or to sign.

## Why it matters

Nearly every modern authentication and confidentiality mechanism (TLS certificates, SSH, code signing, cryptocurrency wallets) is built on correctly keeping one half of this pair secret and the other half public — a mistake in either direction breaks the whole system.

## Core concepts

- **Mathematical relationship, one-way**: deriving the private key from the public key should be computationally infeasible, even though they're related.
- **Public key distribution channels**: certificates, key servers, or direct exchange — and how that distribution is itself authenticated matters (see certificate authorities).
- **Private key storage**: file-based, hardware token, HSM, or cloud KMS — each with different threat models for how the key could leak.
- **Key pair lifecycle**: generation, distribution, rotation, and revocation (what happens when a private key is known to be compromised).
- **One pair, two uses**: the same key pair can be used for encryption or for signing, depending on the protocol, though many systems use separate pairs for each.

## How it works

1. A key pair is generated, ideally using a secure, audited library.
2. The public key is distributed to whoever needs to encrypt to or verify this identity.
3. The private key is stored securely and used only by its owner.
4. If compromised, the key pair is revoked and a new pair is generated and redistributed.

## Worked example

Generate an SSH key pair (`ssh-keygen`) and inspect both files — note the explicit file permissions placed on the private key by default, and what happens if you try to use an overly-permissive private key file with a strict SSH client.

## Attack scenarios

An organisation that never has a clear process for revoking a compromised private key (no revocation list, no rotation runbook) is stuck trusting a key it already knows is in an attacker's hands, because there's no mechanism to tell relying parties to stop trusting it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Store private keys in hardware-backed storage where possible, enforce strict file permissions and access control, and maintain a tested revocation and rotation process for when a key is known or suspected to be compromised.

## Revision questions

- Why is it computationally infeasible to derive a private key from its public counterpart?
- Why does a key pair need a defined revocation process, not just a rotation schedule?
- What's one real difference between storing a private key in a file versus a hardware security module?
