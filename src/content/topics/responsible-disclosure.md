---
{
  "domain": "b22-security-research-methodology",
  "subject": "Proof and reporting",
  "title": "Responsible disclosure",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 551,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "scope-and-authorization",
    "reporting",
    "safe-validation",
    "security-reporting"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "HackerOne Hacktivity: disclosed reports",
      "url": "https://hackerone.com/hacktivity",
      "kind": "tutorial"
    },
    {
      "title": "CISA: Coordinated vulnerability disclosure",
      "url": "https://www.cisa.gov/coordinated-vulnerability-disclosure-process",
      "kind": "official"
    },
    {
      "title": "HackTricks: Reporting and disclosure",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

You found a flaw. Responsible (coordinated) disclosure is telling the owner privately, giving time to fix, and only then going public if at all.

## Definition

Coordinated vulnerability disclosure is the practice of reporting a vulnerability to the affected party through an agreed channel, allowing a fix before public details are released.

## Why it matters

It protects users, keeps you legally safer and builds reputation. Programs and employers look for researchers who follow it.

## Core concepts

- **Channel**: bounty platform, security.txt, vendor contact.
- **Timeline**: acknowledgement, fix window, publication.
- **Minimal data**: only what proves the issue.
- **Safe harbour**: policy protections ([Scope and authorization](../topics/scope-and-authorization/)).
- **Public disclosure**: after fix or agreed deadline.

## How it works

1. Find the program or `security.txt`.
2. Report with a clear, reproducible write-up.
3. Respond to follow-ups; do not publish early.
4. Agree a disclosure date.
5. Publish a write-up when permitted.

## Worked example

You find an exposed admin page on an unlisted host. You stop, write a short report to the listed security contact, include no user data, and wait for a reply before taking any further action.

## Attack scenarios

Not an attack; the risk is mishandling discovery (accessing data, publishing early, extortion-like behaviour).

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Organisations publish clear policies and respond promptly; researchers follow the policy and keep details private until fixed.

## Revision questions

- What is coordinated disclosure?
- Why include minimal data?
