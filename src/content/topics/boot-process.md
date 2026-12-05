---
{
  "domain": "b1-computer-and-it-fundamentals",
  "subject": "Hardware",
  "title": "Boot process",
  "difficulty": "beginner",
  "importance": "core",
  "tier": "compact",
  "order": 8,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "bios-and-uefi",
    "kernel-and-user-mode",
    "services-and-systemd",
    "operating-system-architecture"
  ],
  "written": true,
  "depth": "standard",
  "commands": [
    "dmesg",
    "journalctl"
  ],
  "tools": [],
  "references": [
    {
      "title": "TryHackMe: Linux and OS fundamentals",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "Hack The Box Academy: fundamentals modules",
      "url": "https://academy.hackthebox.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

From power button to login screen: firmware, bootloader, kernel, init system, services.

## Definition

The boot sequence: firmware initialisation, bootloader (GRUB/Windows Boot Manager), kernel load, init (systemd), service start and login.

## Why it matters

Each stage is a place to attack (bootloader, init scripts) or protect (Secure Boot, signed kernels, disk encryption).

## Core concepts

- **Firmware → bootloader → kernel → init**.
- **initramfs**.
- **Boot parameters**.
- **Service start order**.
- **Boot logs**.

## How it works

1. Firmware hands over to the bootloader.
2. Bootloader loads the kernel and initramfs.
3. Kernel mounts root and starts init.
4. Init starts services and login.

## Worked example

Read `dmesg | head -50` and `journalctl -b` on a lab VM and mark each boot stage.

## Attack scenarios

Unprotected bootloaders allow single-user mode root access with physical access.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Bootloader password, encrypted disks, Secure Boot, restrict physical access.

## Revision questions

- List the boot stages.
- Why encrypt the disk?
