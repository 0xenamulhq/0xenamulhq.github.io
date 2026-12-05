---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "Software supply chain security",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 385,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sbom",
    "artifact-signing",
    "dependency-security",
    "ci-cd-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "syft",
    "trivy"
  ],
  "tools": [],
  "references": [
    {
      "title": "OpenSSF Scorecard and practices",
      "url": "https://openssf.org/",
      "kind": "standard"
    },
    {
      "title": "CISA software supply chain guidance",
      "url": "https://www.cisa.gov/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Your software is only as trustworthy as everything it is built from: libraries, build tools, registries and pipelines.

## Definition

Protecting the integrity of source, dependencies, build systems and distribution against tampering and malicious packages.

## Why it matters

Dependency confusion, typosquatting and compromised build tools have caused major incidents.

## Core concepts

- **Dependency confusion and typosquatting**.
- **Build integrity**.
- **Provenance**.
- **Pinning**.
- **Signing**.

## How it works

1. Dependencies are resolved.
2. Build produces artifacts.
3. Provenance is recorded.
4. Consumers verify before use.

## Worked example

Pin dependencies with a lock file and verify hashes for a small project.

## Attack scenarios

Malicious packages, hijacked maintainers and tampered builds.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Lock files, private registries with controls, provenance attestation, signed artifacts.

## Revision questions

- What is dependency confusion?
- Why pin and hash dependencies?
