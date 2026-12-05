---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "File handling",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 89,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "path-traversal",
    "file-upload-vulnerabilities",
    "exception-handling",
    "pipes-and-redirection"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "cat",
    "python"
  ],
  "tools": [],
  "references": [
    {
      "title": "Python documentation",
      "url": "https://docs.python.org/3/",
      "kind": "official"
    },
    {
      "title": "OWASP Cheat Sheet Series",
      "url": "https://cheatsheetseries.owasp.org/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Programs read and write files all the time. How they choose the filename and handle the content is a major security surface.

## Definition

Opening, reading, writing, creating and deleting files with modes, paths, permissions and error handling.

## Why it matters

Path traversal, unsafe uploads, race conditions on temp files and insecure permissions all come from file handling.

## Core concepts

- **Paths and permissions**.
- **Modes**: read, write, append.
- **Temp files**.
- **Atomic operations**.
- **Closing and errors**.

## How it works

1. Program receives or builds a path.
2. Opens it with a mode.
3. Reads or writes.
4. Closes and handles errors.

## Worked example

Write a function that serves files from `./public`; then test `../` inputs and canonicalise with `os.path.realpath` plus a prefix check.

## Attack scenarios

User-controlled filenames lead to traversal; predictable temp names to symlink attacks.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Canonicalise and allowlist, random temp names, least-privilege permissions.

## Revision questions

- How do you stop path traversal in code?
- Why use random temp filenames?
