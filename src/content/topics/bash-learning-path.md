---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: essential",
  "title": "Bash learning path",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 116,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "pipes-and-redirection",
    "linux-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "GNU Bash Reference Manual",
      "url": "https://www.gnu.org/software/bash/manual/",
      "kind": "official"
    },
    {
      "title": "OverTheWire: wargames",
      "url": "https://overthewire.org/wargames/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Bash is the connective tissue of nearly every Linux-based engagement: chaining recon tools, parsing output, and automating repetitive steps all happen at the shell before they happen anywhere fancier.

## Definition

A learning path for Bash as a daily-driver scripting tool: variables, control flow, pipes/redirection fluency, and writing small reusable scripts that chain existing command-line tools together.

## Why it matters

Most of the speed gap between a slow manual tester and a fast one is Bash fluency — the ability to turn a five-step manual process into a one-line pipeline or a five-line reusable script.

## Core concepts

- **Variables and quoting**: `$VAR` vs `"$VAR"` — quoting mistakes are the most common source of broken scripts.
- **Control flow**: `if`/`for`/`while`, the backbone of any automation script.
- **Pipes and redirection** (own prerequisite topic) in practical combination with `grep`/`cut`/`awk`/`sed`.
- **Exit codes** (`$?`): how one command in a pipeline signals success/failure to the next.
- **Writing reusable scripts** with `#!/bin/bash` and `chmod +x`, rather than retyping long commands.

## How it works

1. Complete **OverTheWire: Bandit** to build command-line and scripting fluency simultaneously.
2. Learn variable quoting rules deliberately — they cause more real bugs than any other Bash feature.
3. Write a script that takes a file of targets and loops over them running a single tool.
4. Learn `grep`/`cut`/`awk`/`sed` well enough to build a one-line log-parsing pipeline from memory.
5. Combine the above into a small reusable recon script with proper exit-code checks.

## Worked example

Write a five-line Bash script that reads a text file of IPs line by line and pings each once, printing only the ones that respond — small enough to finish in minutes, useful enough to reuse.

## Attack scenarios

A one-line Bash pipeline (`grep`, `cut`, `sort -u`) can turn a raw access log into a ranked list of suspicious source IPs faster than any GUI tool, which is why shell fluency is a genuine force-multiplier in both offense and defence.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why does forgetting to quote a variable (`$VAR` vs `"$VAR"`) cause real bugs?
- What does an exit code let the next command in a pipeline know?
- Why write a 5-line reusable script instead of retyping a long command each time?
