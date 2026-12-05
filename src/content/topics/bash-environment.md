---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "Bash environment",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 44,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "environment-variables",
    "linux-environment-variable-risks",
    "shell-scripting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "echo",
    "printf"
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

Your shell has settings (variables, aliases, startup files) that shape every command you run.

## Definition

The Bash environment consists of shell and exported variables, startup files (`.bashrc`, `.profile`), aliases, functions and options.

## Why it matters

Startup files and variables are persistence and escalation locations; inheriting a hostile environment is a privileged-script bug ([Linux environment variable risks](../topics/linux-environment-variable-risks/)).

## Core concepts

- **Exported vs local variables**.
- **Startup file order**.
- **PATH**.
- **Aliases and functions**.
- **History**.

## How it works

1. Shell starts and reads startup files.
2. Variables are set and exported.
3. Child processes inherit exports.
4. Commands resolve via PATH.

## Worked example

`env | sort` and `echo $PATH` in a lab, then read `~/.bashrc` for custom aliases.

## Attack scenarios

Writable startup files provide persistence; poisoned PATH changes which program runs.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Protect startup files, sanitise environments in privileged contexts.

## Revision questions

- Which variables do child processes inherit?
- Why guard `.bashrc`?
