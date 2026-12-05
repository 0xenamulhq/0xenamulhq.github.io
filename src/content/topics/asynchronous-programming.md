---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Data and communication",
  "title": "Asynchronous programming",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 96,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "multithreading",
    "sockets",
    "apis",
    "javascript-learning-path"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MDN Web Docs",
      "url": "https://developer.mozilla.org/",
      "kind": "official"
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

Asynchronous code starts a slow task (like a network call) and carries on, coming back when it finishes.

## Definition

Non-blocking concurrency through callbacks, promises/futures and async/await running on an event loop.

## Why it matters

Modern web back ends and front ends are asynchronous; timing windows and unhandled errors create race-like bugs.

## Core concepts

- **Event loop**.
- **Promises/async-await**.
- **Callbacks**.
- **Unhandled rejections**.
- **Ordering guarantees**.

## How it works

1. Task is started.
2. Control returns to the loop.
3. Completion schedules a callback.
4. Loop resumes the continuation.

## Worked example

Write two async fetches in Python/JS that depend on order and observe how results can interleave.

## Attack scenarios

Check-then-act gaps across awaits allow double actions; unhandled failures skip security steps.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Idempotency, atomic server-side checks, handle all error paths.

## Revision questions

- What does the event loop do?
- How can async code cause race conditions?
