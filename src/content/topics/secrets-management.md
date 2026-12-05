---
{
  "domain": "b13-cloud-security",
  "subject": "Data protection and operations",
  "title": "Secrets management",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 360,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cloud-iam",
    "cloud-encryption",
    "git-and-version-control",
    "kubernetes-secrets"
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
      "title": "AWS docs: Secrets Manager",
      "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
      "kind": "official"
    },
    {
      "title": "Microsoft Learn: Key Vault",
      "url": "https://learn.microsoft.com/azure/key-vault/general/overview",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Passwords, API keys and tokens need a safe home. Code and config files are not it.

## Definition

Storing, rotating and controlling access to credentials with dedicated services (Secrets Manager, Key Vault, Vault) instead of code or environment files.

## Why it matters

Leaked secrets in repositories and images are among the most common routes into cloud accounts.

## Core concepts

- **Central secret store**.
- **Rotation**.
- **Short-lived credentials**.
- **Access via identity**.
- **Secret scanning**.

## How it works

1. App authenticates by identity.
2. Fetches the secret at runtime.
3. Secret is rotated centrally.
4. Access is logged.

## Worked example

Run `gitleaks detect` on a repo, then move one secret into a secrets manager and read it at runtime.

## Attack scenarios

Hard-coded keys in code, images or CI logs are found by automated scanners within minutes.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Secret scanning in CI, rotation, no secrets in images, identity-based access.

## Revision questions

- Why avoid secrets in environment files in repos?
- What does rotation do?
