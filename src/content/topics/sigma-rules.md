---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "Sigma rules",
  "difficulty": "advanced",
  "importance": "core",
  "tier": "compact",
  "order": 314,
  "prerequisites": [
    "siem"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "mitre-attandck",
    "detection-engineering",
    "siem"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "Sigma rule repository and spec",
      "url": "https://github.com/SigmaHQ/sigma",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Sigma is a generic, YAML-based format for writing a detection rule once and converting it for many different SIEMs.

## Definition

A vendor-neutral detection-rule language describing log sources, selection logic and conditions, convertible to Splunk/Elastic/Sentinel query syntax.

## Why it matters

It lets you read and share detections without being locked to one product — useful for study and for real SOC work.

## Core concepts

- **logsource/detection/condition structure**.
- **Field mapping per backend**.
- **Conversion tooling**.
- **Community rule repository**.
- **False-positive notes**.

## How it works

1. Rule is written in Sigma YAML.
2. A converter maps it to a target SIEM's query language.
3. Query runs against ingested logs.
4. Hits are reviewed.

## Worked example

Read one public Sigma rule for a common technique and convert it by hand into a plain-English query against your own log fields.

## Attack scenarios

A well-written public Sigma rule often already documents known false positives, saving tuning time.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use community rules as a baseline, convert and test against your own data, keep them updated.

## Revision questions

- Why use a vendor-neutral rule format?
- What does a Sigma rule's condition field do?
