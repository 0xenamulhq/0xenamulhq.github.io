---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "SCA",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 382,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sast",
    "sbom",
    "dependency-security",
    "software-supply-chain-security"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "syft",
    "grype",
    "trivy"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP: Dependency-Check and SCA",
      "url": "https://owasp.org/www-project-dependency-check/",
      "kind": "standard"
    },
    {
      "title": "Grype",
      "url": "https://github.com/anchore/grype",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Software composition analysis checks the libraries you depend on for known vulnerabilities.

## Definition

Tooling that inventories dependencies and matches versions against vulnerability databases (CVE/NVD, advisories).

## Why it matters

Most of a modern app is third-party code; known-vulnerable dependencies are an easy route in.

## Core concepts

- **Dependency inventory**.
- **Transitive dependencies**.
- **Advisory matching**.
- **Licences**.
- **Fix versions**.

## How it works

1. Resolve dependencies.
2. Match against vulnerability data.
3. Report affected packages.
4. Upgrade or mitigate.

## Worked example

Run `syft . ` then `grype .` on a project and read the highest-severity result.

## Attack scenarios

Exploitation of known library CVEs shortly after publication.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Automated SCA in CI, dependency updates, pin and review.

## Revision questions

- Why are transitive dependencies risky?
- What does Grype do?
