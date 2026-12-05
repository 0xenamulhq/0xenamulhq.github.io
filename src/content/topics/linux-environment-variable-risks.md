---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Linux environment variable risks",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "full",
  "order": 268,
  "prerequisites": [
    "environment-variables"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "environment-variables",
    "bash-environment",
    "path-hijacking",
    "sudo-misconfiguration"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "cat"
  ],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux environment variables",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "man7: sudoers env handling",
      "url": "https://man7.org/linux/man-pages/man5/sudoers.5.html",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Environment variables quietly change how programs behave: where to look for commands, which libraries to load, which proxy to use. If a privileged program inherits variables a user controls, that user steers it.

## Definition

Risks arising when privileged processes inherit or trust environment variables set by lower-privileged users, such as `PATH`, library-loading variables and shell startup variables.

## Why it matters

They underlie PATH hijacking, library preloading and sudo-environment issues, and show up in code review of wrappers, cron jobs and set-uid tools.

## Core concepts

- **PATH**: command search order.
- **Library variables**: influence which shared libraries load.
- **Shell variables**: startup behaviour.
- **env_reset**: sudo option that clears the environment.
- **Secrets in env**: visible to same-user processes.

## How it works

1. Identify privileged execution points (sudo, cron, set-uid, services).
2. Check which variables survive into them.
3. Check whether the program trusts them.
4. Reset to a safe minimal environment.

## Worked example

A lab sudo rule preserves an environment variable that affects library loading. The review finding: remove it from `env_keep` and keep `env_reset` enabled.

## Attack scenarios

A low-privilege user sets a variable then runs a privileged helper which loads their code or command.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

`env_reset`, explicit safe `PATH`, never preserve loader variables, sanitise in wrappers, keep secrets out of the environment where possible.

## Revision questions

- Why does sudo reset the environment?
- Which variable families are dangerous in privileged contexts?
