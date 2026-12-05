---
{
  "domain": "b2-linux-fundamentals",
  "subject": "System basics",
  "title": "Hidden files",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 26,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "files-and-directories",
    "linux-filesystem-hierarchy",
    "ssh-key-exposure"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "ls",
    "find"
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

On Linux a name starting with a dot is hidden from normal listings. Hidden does not mean secure.

## Definition

Dotfiles and dot-directories (`.bashrc`, `.ssh`, `.git`) hold user configuration and often credentials; shown with `ls -a`.

## Why it matters

Hidden files frequently contain keys, tokens, history and repository data that matter in reviews.

## Core concepts

- **Dotfile convention**.
- **`.ssh`, `.git`, `.bash_history`, `.config`**.
- **Permissions still apply**.
- **Backups and swap files**.
- **Web roots**: stray `.env`, `.git`.

## How it works

1. Name begins with `.`.
2. Listing hides it by default.
3. Tools show it with flags.
4. Access is still governed by permissions.

## Worked example

Run `ls -la ~` in a lab and list which dotfiles hold secrets; then check `.git` exposure on a lab web root.

## Attack scenarios

Exposed `.git` or `.env` on a web server leaks source and secrets.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Block dotfile access in web servers, tight permissions, secret scanning.

## Revision questions

- Why is a hidden file not secret?
- Which dotfiles hold credentials?
