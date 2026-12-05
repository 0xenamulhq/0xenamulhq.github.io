---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Files and directories",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 24,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-filesystem-hierarchy",
    "file-permissions",
    "file-types",
    "symbolic-and-hard-links"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ls",
    "mkdir",
    "cp",
    "mv",
    "rm",
    "touch",
    "cat",
    "stat",
    "tree"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux fundamentals and Linux privilege escalation",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: Linux Fundamentals",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Everything you do on Linux touches files and directories, so basic handling should be second nature.

## Definition

Core operations for creating, listing, copying, moving, deleting, viewing and inspecting files and directories from the shell.

## Why it matters

Fluent file handling speeds up every lab and avoids destructive mistakes.

## Core concepts

- **ls, cd, pwd**.
- **cp, mv, rm, mkdir**.
- **cat, less, head, tail**.
- **stat and permissions**.
- **Globbing**.

## How it works

1. Shell expands wildcards.
2. The command makes system calls.
3. Kernel checks permissions.
4. Result prints or errors.

## Worked example

Create a practice tree in a lab: `mkdir -p lab/{a,b}`, `touch lab/a/f1`, copy, move and view with `stat`.

## Attack scenarios

Dangerous wildcards (`rm *` mistakes) and files named like options are classic pitfalls.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use `--` before filenames, quote variables, practise in disposable labs.

## Revision questions

- What does `--` do?
- Why quote variables?
