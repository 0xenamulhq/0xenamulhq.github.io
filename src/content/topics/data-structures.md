---
{
  "domain": "b4-programming-and-software-engineering",
  "subject": "Programming fundamentals",
  "title": "Data structures",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 84,
  "prerequisites": [
    "arrays-and-strings"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "arrays-and-strings",
    "algorithms",
    "caching",
    "databases"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Data structures are ways of organising data: lists, maps, stacks, queues, trees. The right one makes code fast and clear.

## Definition

Organised collections with defined operations and costs: arrays, linked lists, hash tables, stacks, queues, trees, graphs.

## Why it matters

Hash-collision denial of service, tree depth abuse and unbounded collections are real vulnerabilities; graphs model AD attack paths.

## Core concepts

- **Hash tables**.
- **Stacks and queues**.
- **Trees and graphs**.
- **Time/space cost**.
- **Bounded vs unbounded**.

## How it works

1. Choose a structure by access pattern.
2. Insert and look up.
3. Operations have cost.
4. Resource limits keep it safe.

## Worked example

Model a toy network as a graph in Python and find the shortest path between two nodes; the same idea powers BloodHound.

## Attack scenarios

Unbounded request-controlled collections exhaust memory; crafted keys can degrade hash performance.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Limit sizes, use hardened hashing, set timeouts.

## Revision questions

- Why are graphs relevant to AD security?
- What is a hash collision attack?
