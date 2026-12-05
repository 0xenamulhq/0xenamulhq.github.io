---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "sudo misconfiguration",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 260,
  "prerequisites": [
    "sudo-and-privilege-management"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-privilege-escalation-concepts",
    "sudo-and-privilege-management",
    "privilege-escalation",
    "suid-and-sgid-abuse"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "sudo",
    "id"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: Linux and Windows privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "man7: sudoers manual",
      "url": "https://man7.org/linux/man-pages/man5/sudoers.5.html",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

`sudo` lets a user run chosen commands as root. A misconfiguration happens when "chosen commands" is wider than intended: a command that can open a shell, edit files or run other programs turns a narrow permission into full root.

## Definition

A sudoers rule that grants more effective power than its author intended, for example allowing a program that can spawn a shell or write arbitrary files, `NOPASSWD` on broad commands, or wildcard arguments.

## Why it matters

`sudo -l` is one of the first things checked on a Linux foothold, and a surprisingly common source of root. Knowing why a rule is risky also makes you a better defender and reviewer.

## Core concepts

- **sudoers rule**: who, on which host, as whom, may run which command.
- **NOPASSWD**: no password prompt.
- **Command with side powers**: editors, pagers, interpreters and file-copy tools can run other programs or write files. The public GTFOBins catalogue lists which standard programs have such features.
- **Wildcards and paths**: loose patterns or writable command paths widen the rule.
- **Environment handling**: kept variables can change a program's behaviour (see [Linux environment variable risks](../topics/linux-environment-variable-risks/)).

## How it works

On your own lab host, run `sudo -l` as a low-privilege user to list what is allowed. For each entry ask: can this program run another program? can it write or read arbitrary files? is the path or an argument controlled by me? Then look the program up in GTFOBins to understand the *capability* it provides.

## Worked example

A lab user may run `/usr/bin/vim` as root with no password. Vim can run shell commands, so the rule is effectively "root shell". The fix is to remove it or replace it with `sudoedit` on a specific file, which edits safely without a shell.

## Where to learn (free resources)

GTFOBins, the sudoers man page, TryHackMe and HTB Academy Linux privilege-escalation modules, the "audit SUID files" lab in this workspace.

## Attack scenarios

After a low-privilege foothold (for example via a web bug), a permissive sudo rule turns that foothold into root, and with root an attacker can read secrets, plant persistence and move to other hosts. The harm scales with how widely the same sudoers file is deployed.

## Defences

Least privilege: grant exact commands with exact arguments, avoid `ALL`, avoid wildcards, use `sudoedit`, require passwords, set `secure_path`, keep `env_reset` on, log sudo use, review rules regularly.

## Revision questions

- Why is allowing an editor via sudo dangerous?
- What does `sudoedit` do differently?
