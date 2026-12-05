---
{
  "domain": "b14-containers-kubernetes-and-devsecops",
  "subject": "Pipeline and supply chain",
  "title": "CI/CD security",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 379,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "ci-cd",
    "software-supply-chain-security",
    "secrets-management",
    "artifact-signing"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "gitleaks"
  ],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    },
    {
      "title": "OWASP Top 10 CI/CD Security Risks",
      "url": "https://owasp.org/www-project-top-10-ci-cd-security-risks/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

CI/CD pipelines build and deploy your code automatically. They hold powerful credentials, so they are prime targets.

## Definition

Security of build and deploy pipelines: runner isolation, secrets handling, branch protection, dependency integrity and artifact trust.

## Why it matters

Compromising a pipeline compromises everything it deploys; supply-chain attacks target exactly this.

## Core concepts

- **Pipeline secrets**.
- **Runner isolation**.
- **Branch protection and reviews**.
- **Poisoned pipeline execution**.
- **Artifact integrity**.

## How it works

1. Code is pushed.
2. Pipeline runs with credentials.
3. Artifacts are built and signed.
4. Deployment happens.

## Worked example

Review a sample pipeline file: where are secrets used, who can modify the workflow, are third-party actions pinned?

## Attack scenarios

Malicious pull requests triggering privileged workflows, leaked secrets in logs, unpinned dependencies.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege tokens, pinned actions, protected branches, signed artifacts, secret scanning.

## Revision questions

- What is poisoned pipeline execution?
- Why pin third-party actions?
