---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Behavioral analysis",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 338,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "malware-dynamic-analysis",
    "indicators-of-compromise",
    "threat-hunting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK",
      "url": "https://attack.mitre.org/",
      "kind": "official"
    },
    {
      "title": "HackTricks: forensics",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Behavioural analysis focuses on what malware does, not what it's made of, since behaviour is harder to disguise.

## Definition

Studying the sequence of actions (process, file, network, persistence) a sample or intrusion performs, often mapped to ATT&CK, to build detections that generalise beyond one sample's hash.

## Why it matters

Attackers change file hashes trivially; the behaviours needed to achieve their goal (persistence, C2, lateral movement) change far less often.

## Core concepts

- **Action sequences, not static features**.
- **Mapping to ATT&CK tactics**.
- **Generalising beyond one sample**.
- **Combining with static/dynamic findings**.
- **Behavioural detection rules**.

## How it works

1. Observe the sequence of actions during dynamic analysis.
2. Map each action to an ATT&CK technique.
3. Identify which actions are essential vs incidental.
4. Write a detection targeting the essential behaviour.

## Worked example

Take a hypothetical malware behaviour sequence (dropper → persistence → C2 beacon) and map each step to an ATT&CK tactic.

## Attack scenarios

A hash-based block is defeated by recompiling; a behaviour-based detection on 'persistence via this registry key pattern' survives it.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Prefer behavioural over hash-based detections where possible, validate they generalise across sample variants.

## Revision questions

- Why do hash-based detections age poorly?
- What makes a behaviour 'essential' vs incidental?
