---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "CPU registers",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 2,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cpu-architecture",
    "alu-and-control-unit",
    "memory-management"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: fundamentals modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Registers are the CPU's tiny scratchpad: the fastest storage, holding the values it is working on right now.

## Definition

Small named storage locations inside the CPU (general-purpose, instruction pointer, stack pointer, flags) used by instructions.

## Why it matters

Reverse engineering and exploit analysis revolve around registers, especially the instruction pointer and stack pointer.

## Core concepts

- **General-purpose registers**.
- **Instruction pointer**.
- **Stack pointer and base pointer**.
- **Flags register**.
- **Calling conventions**.

## How it works

1. Instructions read/write registers.
2. Function calls pass arguments in registers/stack.
3. Stack pointer tracks the call stack.
4. Flags record comparison results.

## Worked example

In a debugger on a lab binary, step through a function and watch the instruction pointer and stack pointer change.

## Attack scenarios

Controlling the instruction pointer is the core of many memory-corruption exploits.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Stack protections, ASLR, DEP/NX and control-flow integrity reduce exploitability.

## Revision questions

- What does the instruction pointer hold?
- Why is the stack pointer important?
