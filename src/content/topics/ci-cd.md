---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Architecture",
  "title": "CI/CD",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 110,
  "prerequisites": [
    "git-and-version-control"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "git-and-version-control"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

CI/CD pipelines run with broad, often unreviewed access to source code, secrets, and deployment targets — which makes a compromised pipeline a direct route to production.

## Definition

Continuous Integration/Continuous Deployment: automated pipelines that build, test and deploy code on every change, typically triggered by a commit or pull request.

## Why it matters

A pipeline that can deploy to production necessarily holds the credentials to do so, which makes pipeline configuration (and who can modify it) a high-value target often overlooked relative to the application it deploys.

## Core concepts

- **Pipeline-as-code**: `.yml` files (GitHub Actions, GitLab CI) that define build/test/deploy steps, themselves a part of the attack surface if an attacker can modify them.
- **Secrets in pipelines**: API keys, deployment credentials, signing keys — often the single highest-value target in the whole SDLC.
- **Third-party actions/plugins**: a compromised or malicious marketplace action runs with the pipeline's own permissions.
- **Branch protection and required review**: whether a pipeline-modifying commit requires review before it runs with production credentials.
- **Supply-chain risk**: a pipeline that pulls dependencies at build time can be poisoned upstream even if the source code itself is clean.

## How it works

1. A commit or PR triggers the pipeline.
2. The pipeline checks out code and resolves dependencies.
3. Build and test stages run, often with access to secrets.
4. On success, a deploy stage pushes to staging/production using stored credentials.

## Worked example

Read a sample GitHub Actions workflow file and identify exactly which steps have access to repository secrets, and whether any of them run on a PR from an untrusted fork.

## Attack scenarios

A workflow that runs on `pull_request_target` with repository secrets available to a PR from an external, untrusted fork is a well-documented pattern for supply-chain compromise via a maliciously crafted PR.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Least-privilege pipeline credentials, required review for pipeline-definition changes, pinned/verified third-party actions, and separating untrusted-PR builds from secret-bearing deploy stages.

## Revision questions

- Why is a CI/CD pipeline often a higher-value target than the application it deploys?
- What's risky about running a privileged workflow trigger on an external pull request?
- Why pin a third-party action to a specific commit hash rather than a mutable tag?
