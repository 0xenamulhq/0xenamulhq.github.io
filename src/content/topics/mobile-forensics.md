---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Mobile forensics",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 335,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "evidence-collection",
    "filesystem-analysis",
    "chain-of-custody"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "NIST SP 800-86: Guide to Integrating Forensic Techniques",
      "url": "https://csrc.nist.gov/pubs/sp/800/86/final",
      "kind": "standard"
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

Mobile forensics extracts and analyses data from phones: messages, app data, location history and more.

## Definition

Acquisition (logical, filesystem or physical) and analysis of mobile device data, dealing with encryption, app sandboxing and OS-specific artifact locations.

## Why it matters

Mobile devices are central to most investigations today, but strong encryption and sandboxing make acquisition the hard part.

## Mental model

A modern phone is a full computer with its own filesystem, app sandboxes and encryption — mobile forensics is disk forensics plus two extra, very hard problems: encryption and vendor-specific lockdown.

## Deep dive

Acquisition methods sit on a spectrum. Logical acquisition reads what the OS is willing to hand over through its official backup/sync APIs (contacts, messages, some app data) — fast and low-risk but incomplete. Filesystem acquisition (often via a jailbreak/root or an exploit chain used by commercial forensic tools) exposes the raw filesystem, including app sandboxes and deleted-but-unoverwritten data. Physical acquisition — a true bit-for-bit copy of flash storage — is the most complete but, on modern encrypted devices, is often useless without the device's own unlock credential, because the data is encrypted at the hardware level and only decrypted after unlock. This is why seizure procedure matters so much: a phone seized unlocked (and immediately put in airplane mode or a Faraday bag to block a remote wipe) can often be fully imaged; the same phone seized locked may yield only what an encrypted-at-rest physical image alone cannot decrypt.

## Core concepts

- **Logical vs physical acquisition**.
- **Device encryption**.
- **App sandboxing**.
- **Backup-based extraction**.
- **Cloud-synced artifacts**.

## How it works

1. Device is seized and documented.
2. An acquisition method is chosen based on access and encryption.
3. Data is extracted and parsed.
4. App-specific artifacts are interpreted.

## Worked example

Read how a phone backup (iTunes/Android ADB backup) is structured and list three artifact types you could recover from one without full physical access.

## Attack scenarios

Device encryption at rest means acquisition method often depends on whether the device is locked or unlocked at seizure.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Proper legal authority before acquisition, device isolation (airplane mode/Faraday bag) to prevent remote wipe.

## Whitebox: source to sink

```text
Not code — a seizure/acquisition decision procedure:

on seizure:
    if device is unlocked:
        enable airplane mode / place in Faraday enclosure immediately
        keep screen active (disable auto-lock) if legally permitted
        attempt logical + filesystem acquisition before anything else
    else:
        document the locked state
        physical acquisition may only yield an encrypted image
        legal process (compelled unlock, manufacturer assistance) may be required
```

## Practise this (labs, in order)

1. [HackTricks: mobile pentesting](https://book.hacktricks.wiki/) — read the Android/iOS data-storage sections to see exactly where app data lives.
2. On your own test device, take an app backup (ADB backup, or an iTunes/Finder encrypted backup) and inspect its structure.

## Chains

A malicious app with excessive permissions (app-security domain) plus weak on-device storage (unencrypted SQLite with credentials) is the chain mobile forensics usually proves: static/dynamic app analysis shows *what the app could do*; mobile forensics on a real device shows *what it actually did*.

## Study real reports

- **HackerOne Hacktivity**, search **"mobile"**, **"Android"**, **"iOS"**: https://hackerone.com/hacktivity
- Look for reports describing insecure local data storage — the forensic recovery steps usually mirror exactly what a report's PoC describes.

## Interview questions

1. Why isolate a phone immediately after seizure?
2. Logical vs filesystem vs physical acquisition — what does each get you?
3. Why can full-disk encryption defeat even a bit-for-bit physical image?
4. Where does app-specific data typically live on a sandboxed OS?

## Revision questions

- Why isolate a device immediately after seizure?
- Logical vs physical acquisition?
