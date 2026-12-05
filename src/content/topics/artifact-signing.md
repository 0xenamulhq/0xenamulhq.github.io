---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "Artifact signing",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 386,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "software-supply-chain-security",
    "ci-cd-security",
    "sbom",
    "cloud-encryption"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "gpg",
    "openssl",
    "sha256sum"
  ],
  "tools": [],
  "references": [
    {
      "title": "Sigstore project",
      "url": "https://github.com/sigstore/cosign",
      "kind": "tutorial"
    },
    {
      "title": "OpenSSF",
      "url": "https://openssf.org/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Signing an artifact proves who built it and that it was not changed afterwards.

## Definition

Cryptographic signatures on binaries, images and packages, verified before deployment.

## Why it matters

Verification stops tampered or unknown artifacts from running in production.

## Core concepts

- **Digital signatures**.
- **Key management**.
- **Keyless signing**.
- **Verification policy**.
- **Transparency logs**.

## How it works

1. Build produces an artifact.
2. Signer signs its digest.
3. Signature is stored.
4. Deployment verifies it.

## Worked example

Sign a file with `gpg --detach-sign` and verify it; then alter the file and watch verification fail.

## Attack scenarios

Unsigned artifacts can be swapped in the registry or pipeline.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Sign in CI, verify at admission, protect signing keys.

## Revision questions

- What does verification protect against?
- Why protect signing keys?
