---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Object-oriented programming",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 86,
  "prerequisites": [
    "functions"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "functions",
    "software-architecture",
    "exception-handling",
    "serialization"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

OOP organises code into objects that bundle data and behaviour, so complex programs stay manageable.

## Definition

A paradigm based on classes, objects, encapsulation, inheritance and polymorphism.

## Why it matters

Understanding objects is needed for deserialization and gadget-chain bugs ([Insecure deserialization](../topics/insecure-deserialization/)) and for reading enterprise Java/PHP/Python code.

## Core concepts

- **Classes and objects**.
- **Encapsulation**.
- **Inheritance**.
- **Polymorphism**.
- **Methods invoked implicitly**: constructors, destructors, magic methods.

## How it works

1. Define a class.
2. Create objects.
3. Call methods.
4. Framework may call special methods automatically.

## Worked example

Write a small class with a `__del__` or `__str__` method and observe when Python calls it implicitly; that implicit call is what gadget chains abuse.

## Attack scenarios

Deserializing attacker data can instantiate classes and trigger implicit methods.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Avoid native deserialization of untrusted data, restrict classes, validate types.

## Revision questions

- What is a gadget chain?
- Why do implicit methods matter for security?
