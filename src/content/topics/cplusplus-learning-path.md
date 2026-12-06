---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: useful",
  "title": "C++ learning path",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 119,
  "prerequisites": [
    "c-learning-path",
    "object-oriented-programming"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "c-learning-path",
    "object-oriented-programming"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "cppreference: C++",
      "url": "https://en.cppreference.com/w/cpp",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

C++ adds object-oriented structure on top of C's manual memory management, which means it inherits C's classic memory-corruption bug classes while adding its own (use-after-free via smart-pointer misuse, vtable corruption).

## Definition

A learning path building on the C path: classes, RAII and smart pointers (`unique_ptr`/`shared_ptr`), and where C++'s memory-safety guarantees still fall short in practice.

## Why it matters

Modern C++ is widely used in performance-critical software (browsers, game engines, security tools themselves), and understanding where its 'safer' memory model still breaks down is directly relevant to real CVEs in those codebases.

## Core concepts

- **RAII**: resource lifetime tied to object scope, C++'s main answer to manual `malloc`/`free` mistakes.
- **Smart pointers** (`unique_ptr`, `shared_ptr`): reduce, but don't eliminate, use-after-free risk if misused (raw pointers kept alongside them, circular references).
- **Virtual functions and vtables**: how polymorphism is implemented, and why vtable corruption is a specific exploitation technique.
- **Move semantics**: a source of subtle bugs when an object is used after being moved-from.
- **Still-sharp edges**: raw pointers, manual `new`/`delete`, and C-style arrays remain fully present and fully dangerous in C++.

## How it works

1. Confirm C fundamentals (pointers, manual memory) are solid first.
2. Learn RAII by writing a small class that manages a resource (a file handle) via its constructor/destructor.
3. Practise `unique_ptr`/`shared_ptr` and deliberately introduce a use-after-move bug to see what happens.
4. Read about vtable layout and why it matters for certain memory-corruption exploitation techniques.
5. Read a disclosed C++ use-after-free CVE write-up (a browser engine bug is a good example) to see a real instance.

## Worked example

Write a small C++ class wrapping a `unique_ptr<int>`, move it into another variable, and then deliberately dereference the moved-from pointer to observe undefined behaviour firsthand in a disposable test program.

## Attack scenarios

A browser rendering engine's use-after-free bug, where an object is freed but a dangling raw pointer to it is used shortly after, remains one of the most consistently disclosed and exploited vulnerability classes in modern C++ codebases.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why do smart pointers reduce but not eliminate use-after-free risk?
- What's a vtable, and why does its corruption matter for exploitation?
- Why does C++ still have 'sharp edges' despite RAII and smart pointers existing?
