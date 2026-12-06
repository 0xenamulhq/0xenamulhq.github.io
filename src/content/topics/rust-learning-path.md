---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Language paths: specialised",
  "title": "Rust learning path",
  "difficulty": "advanced",
  "importance": "optional",
  "tier": "compact",
  "order": 122,
  "prerequisites": [
    "c-learning-path"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "c-learning-path"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "The Rust Programming Language (book)",
      "url": "https://doc.rust-lang.org/book/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Rust's core pitch is memory safety without a garbage collector, enforced entirely at compile time — understanding how it achieves this tells you exactly which C/C++ bug classes it eliminates, and which it doesn't.

## Definition

A learning path for reading Rust well enough to understand its security value proposition: ownership/borrowing, why the borrow checker prevents whole bug classes, and the narrow `unsafe` escape hatch where C-style bugs can still occur.

## Why it matters

Rust is increasingly used to rewrite security-critical components (parts of browsers, new security tools) specifically because its ownership model eliminates use-after-free and most buffer overflows by construction, at compile time.

## Core concepts

- **Ownership**: every value has exactly one owner, enforced at compile time — the foundation of Rust's safety guarantees.
- **Borrowing**: references with compiler-enforced rules preventing data races and use-after-free.
- **The borrow checker**: why many memory-corruption bug classes simply fail to compile in safe Rust.
- **`unsafe` blocks**: the explicit, auditable escape hatch where Rust's guarantees are suspended — exactly where to focus a security review.
- **Cargo**: Rust's package manager/build tool, relevant to supply-chain considerations (malicious crates).

## How it works

1. Learn ownership and borrowing via the free official Rust book — go slowly, this is the one genuinely new concept.
2. Write a small program and deliberately trigger a borrow-checker error, then read the compiler's explanation.
3. Search a real Rust codebase for its `unsafe` blocks specifically — security reviews often focus there first.
4. Learn how Cargo resolves dependencies and why a malicious crate is a genuine supply-chain risk.
5. Compare the same small buggy program written in C (use-after-free) vs. attempting it in safe Rust, to see it fail to compile.

## Worked example

Write a tiny Rust program that intentionally tries to use a value after moving it, and read the compiler's error message carefully — the exact mechanism that prevents an entire class of C/C++ bugs from ever reaching runtime.

## Attack scenarios

A security review of a Rust codebase that focuses entirely on its `unsafe` blocks, rather than reading the whole codebase line by line, reflects a real and well-founded assumption: memory-corruption bugs in safe Rust are extremely rare by design.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences



## Revision questions

- Why does the borrow checker prevent use-after-free bugs at compile time?
- Why do security reviews of Rust code focus specifically on `unsafe` blocks?
- What supply-chain risk does Cargo introduce that's conceptually similar to risks in npm or pip?
