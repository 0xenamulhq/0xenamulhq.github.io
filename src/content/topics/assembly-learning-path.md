---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: specialised",
  "title": "Assembly learning path",
  "difficulty": "advanced",
  "importance": "optional",
  "tier": "compact",
  "order": 123,
  "prerequisites": [
    "cpu-registers",
    "computer-architecture"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "cpu-registers",
    "computer-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "x86-64 Assembly (reference)",
      "url": "https://www.felixcloutier.com/x86/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Reverse engineering and exploit development both bottom out in assembly eventually — a disassembler shows you assembly whether or not the original source was ever meant to be read by a human.

## Definition

A learning path for reading (not necessarily writing) x86-64 assembly: registers, the stack, common instruction patterns, and recognising what a function is doing from a disassembler's output.

## Why it matters

No amount of high-level language knowledge substitutes for reading assembly when reverse-engineering a compiled binary or understanding exactly how a buffer overflow overwrites a return address.

## Core concepts

- **Registers**: the CPU's fastest storage, referenced constantly in disassembled code (RAX, RBP, RSP, etc.).
- **The stack**: how function calls, return addresses, and local variables are laid out in memory.
- **Common instruction patterns**: `mov`, `push`/`pop`, `call`/`ret`, `cmp`/`jmp` cover a surprising share of real disassembly.
- **Calling conventions**: how arguments are passed to a function (which register/stack slot holds which argument).
- **Reading a disassembler's output**: recognising function prologues/epilogues and loop structures by pattern, not translating line by line.

## How it works

1. Learn x86-64 register names and the stack's basic layout via a free reference.
2. Compile a tiny C program and disassemble it (`objdump -d` or a disassembler of your choice) to see the mapping from source to assembly firsthand.
3. Learn to recognise a function prologue/epilogue pattern (`push rbp; mov rbp, rsp` ... `leave; ret`) on sight.
4. Study how a classic stack buffer overflow overwrites the saved return address, at the assembly level.
5. Practise reading (not writing) short disassembled snippets from CTF reverse-engineering challenges, aiming for pattern recognition over line-by-line translation.

## Worked example

Compile a 5-line C function, disassemble it, and manually trace which register holds its single argument and where its return value ends up — the smallest possible end-to-end source-to-assembly exercise.

## Attack scenarios

A classic stack buffer overflow's entire mechanism — overwriting the saved return address so `ret` jumps somewhere the attacker chose — is only fully visible once you can read the assembly around a function's prologue and epilogue.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why does a disassembler show you assembly regardless of what source language was originally compiled?
- What does a 'function prologue' typically set up on the stack?
- Why is pattern recognition more useful than line-by-line translation when reading disassembly under time pressure?
