---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Incident response",
  "title": "Eradication",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 322,
  "prerequisites": [
    "containment"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "containment",
    "recovery",
    "root-cause-analysis"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-61",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Eradication removes the attacker's presence completely, not just the obvious parts.

## Definition

Removing malware, backdoors, persistence mechanisms and the root-cause vulnerability, informed by the full scope found during analysis.

## Why it matters

Removing only the visible malware while leaving a scheduled task or a second backdoor means the attacker is back within days.

## Core concepts

- **Full scope removal, not partial**.
- **Root-cause fix, not just symptom**.
- **Persistence mechanism hunting**.
- **Credential rotation**.
- **Verification before declaring done**.

## How it works

1. Confirmed scope from analysis is used.
2. All artifacts and persistence are removed.
3. Root cause is patched.
4. Verification confirms nothing remains.

## Worked example

List the persistence mechanisms you'd specifically check for on a compromised Linux and a compromised Windows host before declaring eradication complete.

## Attack scenarios

Partial eradication is one of the most common reasons incidents recur within weeks.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Use the full scope from analysis, verify with a second scan/review, rotate all touched credentials.

## Revision questions

- Why is eradicating only visible malware insufficient?
- What should be verified before declaring eradication done?
