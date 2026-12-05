---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "ALU and control unit",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 3,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cpu-architecture",
    "cpu-registers",
    "computer-architecture"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

The ALU does the maths and logic; the control unit decides what happens next. Together they make the CPU work.

## Definition

The arithmetic logic unit performs arithmetic and bitwise operations; the control unit sequences fetch-decode-execute and signals other components.

## Why it matters

Understanding them explains integer overflow, flags and how instructions become behaviour.

## Core concepts

- **ALU operations**.
- **Control signals**.
- **Flags**: carry, zero, overflow.
- **Word size**.
- **Overflow behaviour**.

## How it works

1. Control unit fetches and decodes.
2. ALU executes the operation.
3. Flags update.
4. Result goes to a register or memory.

## Worked example

Add two 8-bit values near 255 in a small C program and observe wraparound, which is how integer overflow arises.

## Attack scenarios

Integer overflows lead to wrong buffer sizes and memory bugs.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use checked arithmetic, wider types, compiler warnings.

## Revision questions

- What is wraparound?
- What does the control unit do?
