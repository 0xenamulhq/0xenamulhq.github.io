---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "BIOS and UEFI",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 7,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "boot-process",
    "computer-architecture",
    "storage-devices"
  ],
  "written": true,
  "depth": "standard",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "UEFI Forum specifications overview",
      "url": "https://github.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

BIOS/UEFI is the first code that runs when you power on. It wakes the hardware and hands control to the bootloader.

## Definition

Firmware initialising hardware and starting the boot process; UEFI adds Secure Boot, a modular design and GPT support over legacy BIOS.

## Why it matters

Firmware attacks and boot tampering persist below the OS; Secure Boot and measured boot defend the chain.

## Core concepts

- **Firmware vs OS**.
- **Boot order**.
- **Secure Boot**.
- **Firmware passwords and updates**.
- **TPM and measured boot**.

## How it works

1. Power on; firmware runs POST.
2. It selects the boot device.
3. Verifies (Secure Boot) and loads the bootloader.
4. Bootloader loads the OS.

## Worked example

Inspect Secure Boot state on a lab machine and note what changes if it is disabled.

## Attack scenarios

Bootkits and malicious firmware survive OS reinstalls.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Enable Secure Boot and firmware passwords, update firmware, use TPM.

## Revision questions

- What does Secure Boot verify?
- Why is firmware persistence dangerous?
