---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Engineering practice",
  "title": "Git and version control",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 97,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "secure-software-development",
    "ci-cd",
    "code-review"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "git",
    "gitleaks"
  ],
  "tools": [],
  "references": [
    {
      "title": "Pro Git book",
      "url": "https://github.com/progit/progit2",
      "kind": "tutorial"
    },
    {
      "title": "Gitleaks",
      "url": "https://github.com/gitleaks/gitleaks",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Git records every version of your code so you can undo, compare and collaborate. It also records mistakes forever.

## Definition

A distributed version control system storing commits, branches and history, used with hosting platforms.

## Why it matters

Leaked secrets in history, exposed `.git` directories and reviewing diffs of patches are core security skills; your portfolio lives in Git.

## Core concepts

- **Commits, branches, merges**.
- **Remotes**.
- **History is permanent**.
- **`.gitignore`**.
- **Signed commits**.

## How it works

1. Stage changes.
2. Commit with a message.
3. Push to a remote.
4. Review diffs and merge.

## Worked example

Run `gitleaks detect` on one of your own repositories and see if any secrets ever entered history.

## Attack scenarios

Committed API keys, exposed `.git` on web servers, secrets in old commits.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Secret scanning, `.gitignore`, rotate leaked keys, protect branches, sign commits.

## Revision questions

- Why does deleting a secret from a file not remove it?
- What does `gitleaks` do?
