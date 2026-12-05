---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "YARA rules",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 315,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "threat-hunting",
    "edr-and-xdr"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "yara"
  ],
  "tools": [],
  "references": [
    {
      "title": "YARA on GitHub",
      "url": "https://github.com/VirusTotal/yara",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

YARA finds malware by pattern-matching strings and bytes inside files, like grep for malicious code.

## Definition

A rule format describing strings, byte patterns and conditions used to classify or hunt for files matching known malware families.

## Why it matters

Analysts use YARA both to scan suspect files and to hunt across an estate for a known indicator.

## Core concepts

- **Strings and hex patterns**.
- **Conditions combining them**.
- **Rule metadata**.
- **False positives on generic strings**.
- **Scanning at scale**.

## How it works

1. Rule defines strings/patterns.
2. Condition combines them (e.g. 2 of 3).
3. `yara` scans files against the rule.
4. Matches are reported.

## Worked example

Write a simple YARA rule matching a unique string in a sample file and run `yara rule.yar samplefile`.

## Attack scenarios

Overly generic strings cause false positives; overly specific ones miss variants — tuning is the skill.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use specific, tested strings, combine with other detections, keep rules updated.

## Revision questions

- Why avoid overly generic strings in a rule?
- What is a YARA condition?
