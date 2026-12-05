---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Ransomware",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 345,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "malware-classification",
    "persistence",
    "command-and-control-concepts",
    "cloud-incident-response"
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
      "title": "CISA StopRansomware",
      "url": "https://www.cisa.gov/stopransomware",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Ransomware encrypts victim data and demands payment, often preceded by data theft for 'double extortion.'

## Definition

Malware that encrypts files (often after lateral movement and data exfiltration) and demands payment for a decryption key, frequently delivered via phishing or exposed remote access.

## Why it matters

It's the most common severe incident type a responder will face; the review-and-fix mindset here is entirely about prevention and fast containment, never about decryption or payment advice.

## Core concepts

- **Initial access vectors (phishing, exposed RDP)**.
- **Lateral movement before encryption**.
- **Double extortion (exfiltration + encryption)**.
- **Encryption of backups/shadow copies**.
- **Containment urgency**.

## How it works

1. Attacker gains initial access.
2. They move laterally and often exfiltrate data first.
3. Backups/shadow copies are targeted before encryption.
4. Encryption is triggered broadly, then the ransom note appears.

## Worked example

Write a containment checklist for the moment ransomware encryption is first observed: what gets isolated first and why.

## Attack scenarios

Attackers often disable or delete backups before triggering encryption, specifically to remove the recovery option.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Offline/immutable backups, network segmentation to limit lateral movement, MFA on remote access, fast isolation playbooks.

## Revision questions

- Why do attackers target backups before encrypting?
- What's double extortion?
