---
{
  "domain": "b2-linux-fundamentals",
  "subject": "Packages and shell",
  "title": "Pipes and redirection",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "full",
  "order": 42,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "shell-scripting",
    "regular-expressions",
    "files-and-directories"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "tee",
    "cat",
    "grep",
    "sort",
    "uniq",
    "wc",
    "cut"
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

Pipes connect the output of one command to the input of the next; redirection sends output to files. Together they make small tools powerful.

## Definition

The shell operators `|`, `>`, `>>`, `<`, `2>` and `&>` connect standard streams stdin, stdout and stderr.

## Why it matters

Recon and log analysis are pipelines: filter, sort, count. It is the core data-wrangling skill for a tester.

## Core concepts

- **stdin/stdout/stderr**.
- **Pipe `|`**.
- **Redirects `>`, `>>`, `<`, `2>`**.
- **tee**.
- **Here-docs**.

## How it works

1. Shell sets up file descriptors.
2. Commands run concurrently.
3. Data flows through the pipe.
4. Redirects write to files.

## Worked example

Pipeline on a lab log: `grep Failed auth.log | cut -d' ' -f11 | sort | uniq -c | sort -rn | head` to find top failing sources.

## Attack scenarios

Redirecting to privileged files and shell injection through unsanitised pipelines.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Avoid building shell strings from input, quote, use safe APIs.

## Revision questions

- What is stderr?
- Write a pipeline that counts unique IPs.
