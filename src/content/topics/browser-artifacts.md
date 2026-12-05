---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Browser artifacts",
  "difficulty": "intermediate",
  "importance": "recommended",
  "tier": "compact",
  "order": 331,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-artifacts",
    "timeline-analysis",
    "evidence-collection"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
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

Browsers keep rich history, downloads, cookies and cached files that reveal exactly what a user did online.

## Definition

Artifacts (history, downloads, cache, cookies, session storage) stored by browsers, each in browser-specific formats (often SQLite databases).

## Why it matters

Browser history is frequently the clearest evidence of how an initial compromise (phishing link, malicious download) actually started.

## Core concepts

- **History and downloads**.
- **Cookies and sessions**.
- **Cache**.
- **SQLite-based storage**.
- **Private/incognito limitations**.

## How it works

1. User browses; the browser records history/cache/cookies.
2. Artifacts persist in local SQLite files.
3. An analyst parses these files directly.
4. Timeline is reconstructed from timestamps.

## Worked example

Locate your own browser's history SQLite file and open it (read-only, on a copy) with a SQLite browser to see the raw schema.

## Attack scenarios

A download-history entry showing a malicious file plus a browser-history entry for the exact phishing page it came from often proves the whole initial-access story.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Parse browser artifacts as part of standard triage, treat private-mode limitations as a coverage gap, not an answer.

## Revision questions

- Why are browser artifacts often stored as SQLite?
- What does a download + history pair together prove?
