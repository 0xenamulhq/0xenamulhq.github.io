---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Absolute and relative paths",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 23,
  "prerequisites": [
    "linux-filesystem-hierarchy"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-filesystem-hierarchy",
    "path-traversal",
    "path-hijacking",
    "files-and-directories"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "cd",
    "pwd",
    "realpath",
    "dirname",
    "basename"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

An absolute path starts at `/` and always means one place. A relative path depends on where you currently are.

## Definition

Absolute paths resolve from the root; relative paths resolve from the working directory with `.` and `..` components.

## Why it matters

Path confusion causes real vulnerabilities: path traversal, PATH hijacking and privileged scripts running the wrong file.

## Core concepts

- **`.` and `..`**.
- **Canonicalisation**: resolving to a single form.
- **Working directory**.
- **PATH search**.
- **Traversal sequences**.

## How it works

1. Shell or program receives a path.
2. System resolves each component.
3. Symlinks and `..` change the result.
4. Access is checked on the final object.

## Worked example

Use `realpath ../../etc/passwd` in a lab to see canonicalisation resolve a messy path.

## Attack scenarios

Unvalidated user paths with `../` read arbitrary files ([Path traversal](../topics/path-traversal/)); relative command names enable hijacking.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Canonicalise then verify the prefix, absolute paths in privileged code.

## Revision questions

- Why canonicalise before checking?
- Absolute vs relative path?
