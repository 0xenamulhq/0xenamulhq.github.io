---
{
  "domain": "b11-soc-and-defensive-security",
  "subject": "Tools and detection",
  "title": "EDR and XDR",
  "difficulty": "intermediate",
  "importance": "core",
  "tier": "compact",
  "order": 308,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "siem",
    "threat-hunting",
    "containment"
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
      "title": "Microsoft Defender for Endpoint docs",
      "url": "https://learn.microsoft.com/defender-endpoint/",
      "kind": "official"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

EDR watches what happens on individual machines; XDR stitches that together with network and cloud signals.

## Definition

Endpoint Detection and Response agents record process, file and network activity on hosts and can isolate them; XDR extends correlation across multiple telemetry types.

## Why it matters

Modern attacks are caught (or missed) on the endpoint more than anywhere else; EDR telemetry is often the richest source for an investigation.

## Core concepts

- **Process/file/registry telemetry**.
- **Behavioural detection**.
- **Isolation/containment actions**.
- **XDR = EDR + network + cloud**.
- **Agent tamper protection**.

## How it works

1. Agent records endpoint activity.
2. Behavioural rules flag suspicious chains.
3. Analyst investigates the process tree.
4. Isolation action contains the host.

## Worked example

In a lab VM with an EDR trial (or Sysmon + a SIEM as a substitute), trigger a suspicious process chain and review what telemetry it produced.

## Attack scenarios

Attackers specifically target disabling or evading EDR agents; tamper protection matters.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Tamper-resistant agents, behavioural (not just signature) detection, fast isolation workflows.

## Revision questions

- EDR vs XDR?
- Why is tamper protection important?
