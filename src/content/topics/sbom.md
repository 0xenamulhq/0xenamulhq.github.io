---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "SBOM",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 384,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sca",
    "software-supply-chain-security",
    "dependency-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "syft"
  ],
  "tools": [],
  "references": [
    {
      "title": "Syft SBOM tool",
      "url": "https://github.com/anchore/syft",
      "kind": "tutorial"
    },
    {
      "title": "CISA SBOM resources",
      "url": "https://www.cisa.gov/sbom",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

An SBOM is an ingredients list for software: every component and version inside it.

## Definition

A machine-readable inventory (SPDX, CycloneDX) of components in a software artifact.

## Why it matters

When a new CVE drops, an SBOM answers 'are we affected?' in minutes.

## Core concepts

- **Formats (SPDX, CycloneDX)**.
- **Generation tools**.
- **Component versions and hashes**.
- **Vulnerability matching**.
- **Distribution**.

## How it works

1. Tool inventories components.
2. SBOM is stored with the artifact.
3. New advisories are matched.
4. Affected builds are found.

## Worked example

Generate an SBOM with `syft <image> -o cyclonedx-json` and search it for a specific library.

## Attack scenarios

Without inventories, vulnerable components stay hidden.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Generate SBOMs in CI, store and monitor them.

## Revision questions

- What is in an SBOM?
- How does it help during a new CVE?
