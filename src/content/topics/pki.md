---
{
  "domain": "b15-cryptography",
  "subject": "PKI and TLS",
  "title": "PKI",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 407,
  "prerequisites": [
    "digital-signatures"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "digital-signatures"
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
      "title": "DigiCert: What is PKI? (vendor primer)",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

PKI is the system of paperwork and math that lets a stranger's public key be trusted at all — without it, a public key is just a number with no verified connection to any real identity.

## Definition

Public Key Infrastructure: the full set of roles, policies, and systems (certificate authorities, registration authorities, certificate stores, revocation mechanisms) needed to create, distribute, validate and revoke digital certificates binding public keys to verified identities.

## Why it matters

Every HTTPS connection, every code-signing check, and every S/MIME-signed email relies on some PKI to answer the question 'is this public key really the one belonging to who it claims to belong to' — without that chain of trust, asymmetric cryptography alone can't prevent impersonation.

## Core concepts

- **Certificate Authority (CA)**: a trusted third party that verifies identity and signs certificates binding a public key to that identity.
- **Chain of trust**: a certificate is trusted because it's signed by a CA whose own certificate is trusted, recursively up to a small set of pre-trusted root CAs.
- **Registration Authority (RA)**: handles identity verification, sometimes separately from the CA that actually issues the signed certificate.
- **Revocation**: the mechanism (CRL, OCSP) for telling relying parties a certificate should no longer be trusted, even though it hasn't expired.
- **Root of trust**: the small set of root CA certificates pre-installed in operating systems and browsers that the entire chain ultimately depends on.

## How it works

1. An entity generates a key pair and a certificate signing request (CSR).
2. A CA (via an RA, if separate) verifies the entity's identity according to its policy.
3. The CA signs a certificate binding the public key to the verified identity.
4. Relying parties validate the certificate by checking the signature chain up to a trusted root, and checking it hasn't been revoked.

## Worked example

Inspect a real website's TLS certificate chain in your browser (click the padlock icon) and trace it from the site's own certificate up through any intermediate CAs to the trusted root, noting each signer along the way.

## Attack scenarios

If a single intermediate CA's private key is ever compromised, every certificate it ever signed becomes suspect, which is exactly why CA compromises are treated as major internet-wide security incidents requiring mass revocation, not routine incidents.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Rely on well-governed, audited CAs, monitor certificate transparency logs for unexpected certificates issued for your domains, and ensure revocation checking (OCSP stapling) is actually enabled, not just theoretically supported.

## Revision questions

- Why does PKI need a 'chain of trust' rather than every certificate being independently trusted?
- What's the difference in role between a CA and an RA?
- Why is a CA private-key compromise treated as a major incident rather than routine?
