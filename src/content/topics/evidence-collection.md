---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Evidence collection",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 325,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "chain-of-custody",
    "disk-imaging",
    "memory-forensics"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "dd"
  ],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-86: Guide to Integrating Forensic Techniques",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final",
      "kind": "standard"
    },
    {
      "title": "SANS: Digital forensics and incident response",
      "url": "https://www.sans.org/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Evidence collection is gathering digital artifacts in a way that preserves their integrity and admissibility.

## Definition

The forensically sound process of identifying, acquiring and preserving digital evidence (disk images, memory, logs) with hashes and documentation.

## Why it matters

Evidence collected or handled carelessly can become legally unusable or factually unreliable, no matter how good the later analysis is.

## Core concepts

- **Order of volatility**.
- **Write-blocking**.
- **Hashing for integrity**.
- **Documentation at each step**.
- **Minimizing system interaction**.

## How it works

1. Identify sources by order of volatility (memory before disk).
2. Acquire with write-blocking where possible.
3. Hash immediately to prove integrity.
4. Document every action taken.

## Worked example

Write the order-of-volatility list from most to least volatile (registers, memory, disk, backups) and explain why it matters for the order you collect evidence.

## Attack scenarios

Collecting disk before volatile memory means transient attacker activity in RAM is lost forever.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Follow order of volatility, hash everything immediately, use write-blockers for disk acquisition.

## Revision questions

- What is 'order of volatility'?
- Why hash evidence immediately after acquisition?
