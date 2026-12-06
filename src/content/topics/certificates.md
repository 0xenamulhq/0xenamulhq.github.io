---
{
  "domain": "b15-cryptography",
  "subject": "PKI and TLS",
  "title": "Certificates",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 408,
  "prerequisites": [
    "pki"
  ],
  "subtopics": [],
  "alsoIn": [
    "b5-web-technologies-and-web-security",
    "b13-cloud-security"
  ],
  "related": [
    "pki"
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
      "title": "Let's Encrypt docs",
      "url": "https://letsencrypt.org/docs/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

A certificate is a notarized statement: 'this public key really belongs to this identity,' signed by someone the relying party has already agreed to trust.

## Definition

A digitally signed data structure (typically X.509 format) binding a public key to an identity (a domain name, an organization, an individual), along with validity dates, intended usage, and the issuing CA's signature.

## Why it matters

Certificate validation (expiry, chain, hostname match, revocation status) is one of the most common things silently done wrong in custom HTTP clients and internal services, and a surprising share of real-world TLS vulnerabilities come from skipped validation steps, not broken cryptography.

## Core concepts

- **X.509 structure**: subject, issuer, validity period, public key, extensions (like Subject Alternative Names), and the issuer's signature.
- **Validation types**: Domain Validation (DV, lightest check), Organization Validation (OV), Extended Validation (EV, strictest identity verification).
- **Subject Alternative Names (SAN)**: the field that actually determines which hostnames a certificate is valid for — the deprecated Common Name field is not authoritative in modern validation.
- **Validity period**: certificates expire by design, forcing periodic re-verification and limiting the damage window of an undetected key compromise.
- **Common validation mistakes**: disabling hostname verification 'to make the error go away', ignoring expiry, or trusting self-signed certificates in production without understanding the implication.

## How it works

1. A certificate is generated from a CSR and signed by a CA.
2. A client connecting over TLS receives the certificate (and any intermediate certificates) during the handshake.
3. The client validates the signature chain, checks the hostname against SANs, checks expiry, and checks revocation status.
4. If all checks pass, the client trusts the public key the certificate contains for this connection.

## Worked example

Use `openssl x509 -in cert.pem -text -noout` on any certificate file to inspect its Subject Alternative Names, validity dates, and issuer chain, and identify which of those fields a client's validation logic actually needs to check.

## Attack scenarios

An internal microservice client library that was configured to skip hostname verification 'just to get TLS working' during development, and never fixed before production, accepts any valid certificate for any hostname — effectively providing confidentiality against passive eavesdropping but no protection against an active machine-in-the-middle.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Never disable hostname or chain validation to silence an error, keep certificate lifetimes short and automate renewal, and monitor certificate transparency logs for unauthorized issuance.

## Revision questions

- Why is the Subject Alternative Name field authoritative over the Common Name field for hostname matching?
- What's the practical difference between DV, OV, and EV certificates?
- Why is disabling hostname verification a dangerous way to 'fix' a TLS connectivity error?
