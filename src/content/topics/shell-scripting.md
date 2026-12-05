---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "Shell scripting",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 41,
  "prerequisites": [
    "pipes-and-redirection"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "bash-environment",
    "pipes-and-redirection",
    "regular-expressions",
    "path-hijacking"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "echo",
    "printf",
    "grep",
    "sed",
    "awk"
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

A shell script is a text file of commands. It lets you automate recon, parsing and repetitive checks.

## Definition

Scripts in Bash or POSIX sh using variables, conditionals, loops, functions, pipes and exit codes.

## Why it matters

Automation separates fast testers from slow ones, and reviewing admin scripts finds privileged bugs.

## Core concepts

- **Variables and quoting**.
- **Conditionals and loops**.
- **Exit codes**.
- **Functions**.
- **Safe defaults**: `set -euo pipefail`.

## How it works

1. Shell reads the script.
2. Expands variables and globs.
3. Runs commands in order.
4. Exit code reports success.

## Worked example

Write a short script that loops over a list of lab hosts and prints those responding to `ping -c1`.

## Attack scenarios

Unquoted variables, unsafe temp files and trusting input make privileged scripts exploitable.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Quote variables, validate input, absolute paths, `set -euo pipefail`.

## Revision questions

- Why quote variables?
- What does `set -e` do?
