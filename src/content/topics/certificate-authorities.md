---
{
  "domain": "b15-cryptography",
  "subject": "PKI and TLS",
  "title": "Certificate Authorities",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 409,
  "prerequisites": [
    "certificates"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "certificates"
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
      "title": "Chromium: Certificate Transparency",
      "url": "https://certificate.transparency.dev/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-07"
}
---
## In plain words

A Certificate Authority's entire business is trust, which is exactly why a single CA's mistake or compromise can ripple out to every certificate it ever issued, and why the whole ecosystem builds in ways to catch a CA behaving badly.

## Definition

An organization trusted (via its root or intermediate certificate being present in operating system/browser trust stores) to verify identities and issue signed digital certificates binding public keys to those identities.

## Why it matters

Because trust in a CA is baked into every operating system and browser, a misissued certificate (for the wrong domain, or without proper verification) or a compromised CA private key can let an attacker impersonate any site that relies on that CA — which is why CA governance and oversight matter as much as the cryptography itself.

## Core concepts

- **Root vs intermediate CAs**: root CA keys are kept offline and used rarely; intermediate CAs, signed by the root, do the actual day-to-day certificate issuing — limiting exposure of the root key.
- **Trust store**: the curated list of root CA certificates an OS or browser vendor has decided to trust, and the gatekeeping process for getting added to (or removed from) it.
- **Certificate Transparency (CT)**: a public, append-only log of issued certificates that lets anyone (including domain owners) detect unauthorized or mis-issued certificates for their own domains.
- **CA/Browser Forum baseline requirements**: industry-agreed minimum standards CAs must follow to remain trusted by major browsers.
- **Historical CA failures**: several real-world CA compromises or policy violations have led to CAs being distrusted entirely by major browsers — a documented, recurring category of internet-wide incident.

## How it works

1. A root CA's key, kept offline, signs intermediate CA certificates.
2. Intermediate CAs verify end-entity identities and issue leaf certificates.
3. Issued certificates are logged to public Certificate Transparency logs.
4. Domain owners and researchers monitor CT logs to detect unauthorized issuance for their own domains.

## Worked example

Search Certificate Transparency logs (via a public CT log viewer) for a domain you control or know well, and review the full history of certificates ever issued for it, noting whether any look unexpected.

## Attack scenarios

A CA found to have mis-issued certificates without adequate verification, or to have failed required audits, has historically been distrusted outright by major browsers — instantly breaking every site still relying solely on that CA, which is why relying on a single CA with no monitoring is itself a risk.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Monitor Certificate Transparency logs for your own domains, understand your reliance on specific CAs, and have a certificate-renewal/issuance process that could tolerate a CA being distrusted without extended downtime.

## Revision questions

- Why are root CA keys kept offline while intermediate CAs handle day-to-day issuance?
- What does Certificate Transparency let a domain owner detect that they otherwise couldn't?
- Why would a major browser vendor choose to distrust an entire CA rather than just the specific bad certificate?
