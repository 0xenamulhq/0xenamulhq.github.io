---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Persistence",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 340,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "windows-artifacts",
    "fileless-malware",
    "scheduled-tasks"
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

Persistence is how an attacker's access survives a reboot, logoff, or credential rotation.

## Definition

Mechanisms (registry run keys, scheduled tasks, services, cron jobs, startup folders, WMI subscriptions) that automatically re-execute attacker code.

## Why it matters

If initial access is the door, persistence is deciding to keep a copy of the key; removing malware without removing persistence just means it's back on the next reboot.

## Core concepts

- **Registry run keys**.
- **Scheduled tasks/cron**.
- **Services**.
- **WMI event subscriptions**.
- **Startup folders/profile hooks**.

## How it works

1. Attacker gains initial access.
2. A persistence mechanism is installed.
3. It survives reboot/logoff and re-triggers execution.
4. Defender must find and remove it, not just the payload.

## Worked example

On a lab VM, list the common persistence locations (`run` registry keys, scheduled tasks, cron) and check each for anything unexpected.

## Attack scenarios

Removing a malicious executable but leaving its scheduled task or registry run key means it reinstalls itself at the next trigger.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Audit common persistence locations routinely, alert on changes to them, check all locations during eradication.

## Revision questions

- Name four common persistence mechanisms.
- Why is checking all locations essential during eradication?
