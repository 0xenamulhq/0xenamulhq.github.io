---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "Dependency security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 387,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "sca",
    "sbom",
    "software-supply-chain-security",
    "package-management"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "pip",
    "npm",
    "grype"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "OWASP Dependency-Check",
      "url": "https://owasp.org/www-project-dependency-check/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Every dependency you add is code you did not write but must trust.

## Definition

Practices for selecting, pinning, updating and monitoring third-party libraries.

## Why it matters

Outdated dependencies are among the easiest vulnerabilities to exploit and to fix.

## Core concepts

- **Pin versions**.
- **Update regularly**.
- **Review new packages**.
- **Typosquatting**.
- **Minimise dependencies**.

## How it works

1. Choose carefully.
2. Lock versions.
3. Monitor advisories.
4. Update promptly.

## Worked example

Run `npm audit` or `pip list --outdated` on a project and update one vulnerable package.

## Attack scenarios

Known-vulnerable or malicious packages are exploited soon after publication.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Automated updates, review before adding, minimal dependency footprint.

## Revision questions

- Why lock versions?
- What is typosquatting?
