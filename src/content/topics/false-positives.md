---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Monitoring",
  "title": "False positives",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 304,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "alert-triage",
    "detection-engineering",
    "siem"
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
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

A false positive is an alert that looks malicious but isn't. Too many of them and analysts stop trusting the system.

## Definition

Alerts triggered by legitimate activity that matches a detection rule's pattern; distinguished from false negatives (missed real attacks).

## Why it matters

Alert fatigue from false positives is a leading cause of missed real incidents — a human and process problem, not just a tooling one.

## Core concepts

- **Tuning rules**.
- **Allowlisting known-good**.
- **Feedback loop to detection engineering**.
- **False positive vs false negative**.
- **Fatigue**.

## How it works

1. Rule fires on legitimate activity.
2. Analyst confirms it's benign.
3. Rule is tuned or the activity allowlisted.
4. Future noise is reduced.

## Worked example

Find a noisy rule in a sample ruleset and propose one tuning change (an allowlist condition) that would cut false positives without losing detection.

## Attack scenarios

High false-positive rates cause analysts to dismiss alerts reflexively, including real ones.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Continuous tuning, measuring false-positive rate per rule, fast feedback to detection engineering.

## Revision questions

- Why is alert fatigue dangerous?
- False positive vs false negative?
