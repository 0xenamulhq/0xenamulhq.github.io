---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Engineering practice",
  "title": "Debugging",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 100,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "testing",
    "exception-handling",
    "pointers",
    "memory-management-in-programming"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "gdb",
    "python"
  ],
  "tools": [],
  "references": [
    {
      "title": "GNU Debugger user guide (overview)",
      "url": "https://github.com/",
      "kind": "tutorial"
    },
    {
      "title": "Python documentation",
      "url": "https://docs.python.org/3/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Debugging is finding out why a program does not do what you expect, by observing it while it runs.

## Definition

Using breakpoints, stepping, logging and inspection tools to understand program state and control flow.

## Why it matters

Debugging is how you understand vulnerable code, reproduce crashes and verify patches.

## Core concepts

- **Breakpoints and stepping**.
- **Inspecting variables/memory**.
- **Logging**.
- **Reproducing**.
- **Core dumps**.

## How it works

1. Reproduce the problem.
2. Set breakpoints.
3. Inspect state.
4. Form and test a hypothesis.

## Worked example

Step through a small C or Python program in a debugger and watch a variable change as you step.

## Attack scenarios

Debug builds and leftover debug endpoints leak information in production.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Disable debug in production, protect core dumps, strip debug information where appropriate.

## Revision questions

- Why disable debug mode in production?
- What is a hypothesis in debugging?
