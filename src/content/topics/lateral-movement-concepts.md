---
{
  "domain": "b7-penetration-testing-and-offensive-security",
  "subject": "Testing and exploitation",
  "title": "Lateral movement concepts",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 221,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "post-exploitation",
    "privileged-accounts",
    "ad-attack-paths",
    "windows-credential-exposure",
    "ssh-key-exposure"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "MITRE ATT&CK: Lateral Movement (TA0008)",
      "url": "https://attack.mitre.org/tactics/TA0008/",
      "kind": "standard"
    },
    {
      "title": "TryHackMe: related rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: related modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

After landing on one machine, an attacker (or a tester proving impact) looks for how to reach others. That sideways step is lateral movement.

## Definition

Lateral movement is the set of techniques used to move from one compromised system to others in a network, typically by reusing credentials, tokens, keys or trusted remote-access services.

## Why it matters

It is what turns a single foothold into a breach. Understanding it lets testers explain real impact and lets defenders place controls that stop spread.

## Core concepts

- **Credentials and keys**: the usual currency.
- **Remote services**: SSH, RDP, SMB, WinRM, management agents.
- **Trust relationships**: shared admin accounts, domain trusts.
- **Segmentation**: network boundaries that limit reach.
- **Detection**: unusual authentication paths.

## How it works

1. Find credentials or tokens on the foothold.
2. Identify reachable hosts and services.
3. Check which accounts are valid where.
4. Prove access minimally and stop within scope.

## Worked example

In a two-VM lab you find a stored SSH key on host A and note that it is accepted on host B. The finding is 'key reuse allows host-to-host movement'; the fix is per-host keys and passphrases.

## Attack scenarios

One compromised workstation leads to file servers, then identity systems. Shared local admin passwords and flat networks make it fast.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Segmentation, unique credentials per host (LAPS), tiered admin, restricted remote-access paths, monitoring of east-west authentication, and egress control.

## Revision questions

- Why does credential reuse enable lateral movement?
- Name two controls that slow it.
