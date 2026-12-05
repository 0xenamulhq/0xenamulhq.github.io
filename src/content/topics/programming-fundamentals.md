---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Programming fundamentals",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 79,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "variables-and-data-types",
    "conditions-and-loops",
    "functions",
    "data-structures",
    "secure-software-development"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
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
    },
    {
      "title": "PortSwigger Web Security Academy (see the bugs in context)",
      "url": "https://portswigger.net/web-security",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Programming is giving a computer precise step-by-step instructions. You need it to read vulnerable code, write tools and understand how bugs form.

## Definition

The core ideas shared by all languages: data (variables, types), control flow (conditions, loops), reuse (functions), structure (data structures, objects) and input/output.

## Why it matters

Whitebox testing, exploit scripting and automation all need you to read code fluently. Most vulnerabilities are programming mistakes.

## Core concepts

- **Input, process, output**.
- **Data types**.
- **Control flow**.
- **Functions and modules**.
- **Errors and debugging**.

## How it works

1. Write the logic in a language.
2. An interpreter or compiler turns it into machine actions.
3. The program reads input, applies logic, produces output.
4. Bugs appear where input is trusted wrongly.

## Worked example

Write a 10-line Python script that reads a hostname list and prints those that contain 'dev'. Then think about what happens with odd input.

## Attack scenarios

Almost every injection and memory bug is a place where the programmer assumed input would be well-behaved.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Validate input, use safe APIs, test, review.

## Revision questions

- Why does a pentester need to read code?
- What is input validation?
