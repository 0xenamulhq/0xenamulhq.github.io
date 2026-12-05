---
{
  "domain": "b22-security-research-methodology",
  "subject": "Research skills",
  "title": "Technical research",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 536,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "reading-research-papers",
    "cve-analysis",
    "patch-analysis",
    "source-code-auditing"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "PortSwigger Research",
      "url": "https://portswigger.net/research",
      "kind": "tutorial"
    },
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    },
    {
      "title": "HackTricks: Research resources",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Researching means learning a new bug class or technology deeply enough to find bugs in it, by reading, testing and writing down what you learn.

## Definition

Technical security research is the structured process of studying a technology or vulnerability class, forming hypotheses, testing them and documenting findings.

## Why it matters

It is how experts keep up and find novel bugs. It grows from the habit of reading write-ups, reproducing them and extending them.

## Core concepts

- **Question-driven**: start with a hypothesis.
- **Read primary sources**: specs, source, advisories.
- **Reproduce first**: before claiming novelty.
- **Note-taking**: your knowledge base.
- **Share**: write-ups build reputation.

## How it works

1. Pick a narrow question.
2. Gather primary sources.
3. Reproduce known results.
4. Extend with your own tests.
5. Write up what you learned.

## Worked example

Pick HTTP request smuggling: read the spec sections on message length, reproduce a PortSwigger lab, then write a one-page note on which header combinations the lab relies on.

## Attack scenarios

Attackers and researchers alike use the same loop; novelty often comes from combining two known ideas.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

For organisations: encourage research, publish advisories, run bounty programs.

## Revision questions

- What makes a research question good?
- Why reproduce before extending?
