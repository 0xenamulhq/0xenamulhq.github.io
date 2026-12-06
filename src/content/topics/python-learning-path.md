---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: essential",
  "title": "Python learning path",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 113,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "programming-fundamentals"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Python official tutorial",
      "url": "https://docs.python.org/3/tutorial/",
      "kind": "official"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Python is the closest thing this field has to a universal tool: recon scripts, exploit PoCs, automation, and most CTF solve-scripts default to it.

## Definition

A learning path for Python as a security practitioner's primary scripting language: syntax fundamentals, the standard library modules used constantly (requests, socket, re, json, argparse), and reading/adapting other people's PoC scripts.

## Why it matters

Being able to read and lightly modify a public PoC script, or write a quick recon/parsing script yourself, saves enormous time compared to doing everything by hand through a GUI tool.

## Core concepts

- **Core syntax**: variables, control flow, functions, lists/dicts — the basics, fast.
- **The `requests` library**: the single most useful module for anything web-security related.
- **`argparse`**: turning a one-off script into a reusable CLI tool with flags.
- **Reading PoC code safely**: understanding what a script does *before* running it against anything.
- **Virtual environments** (`venv`): keeping project dependencies isolated, standard practice for any real script.

## How it works

1. Learn core syntax via a free interactive course.
2. Write small automation scripts (file renaming, simple parsing) to build comfort.
3. Learn `requests` by writing a script that sends an HTTP request and inspects the response.
4. Read (don't run blindly) a few public PoC scripts on GitHub for CVEs you've studied, to see idiomatic patterns.
5. Build one small recon tool end-to-end (e.g., a subdomain list deduplicator) to consolidate everything.

## Worked example

Write a 15-line Python script using `requests` that sends a GET request to a lab target and prints the response status code and a specific header — the kind of small, verifiable step that builds real fluency fast.

## Attack scenarios

A researcher who can read Python fluently can evaluate a public exploit PoC for safety and correctness before running it, rather than blindly trusting unfamiliar code against a target.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why is `requests` usually the first library worth learning well?
- What's the risk of running an unfamiliar PoC script without reading it first?
- Why use a virtual environment instead of installing packages globally?
