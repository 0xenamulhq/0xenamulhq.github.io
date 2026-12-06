---
{
  "domain": "b9-privilege-escalation",
  "subject": "Windows",
  "title": "Windows kernel vulnerabilities",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 278,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "token-impersonation-concepts"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Windows privilege escalation",
      "url": "https://book.hacktricks.wiki/",
      "kind": "tutorial"
    },
    {
      "title": "TryHackMe: privilege escalation rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    },
    {
      "title": "NVD: CVE database",
      "url": "https://nvd.nist.gov/",
      "kind": "official"
    },
    {
      "title": "MITRE ATT&CK: Exploitation for Privilege Escalation",
      "url": "https://attack.mitre.org/techniques/T1068/",
      "kind": "standard"
    }
  ],
  "lastReviewed": "2026-12-06"
}
---
## In plain words

Windows kernel vulnerabilities sit alongside token-impersonation tricks as the two main routes from 'a service account' to 'NT AUTHORITY\SYSTEM' — but kernel bugs work even when no impersonation privilege is available at all.

## Definition

Vulnerabilities in the Windows kernel (`ntoskrnl.exe`) or in kernel-mode drivers that let a local, low-privileged process execute code with SYSTEM privileges or corrupt kernel memory; common classes include driver bugs (especially third-party drivers with weak input validation), race conditions, and flawed pool-memory handling.

## Why it matters

Patch Tuesday regularly includes kernel-mode fixes precisely because this class keeps recurring, and because third-party drivers (printer drivers, antivirus kernel components, hardware vendor utilities) run in kernel mode too, the real attack surface is much larger than Microsoft's own code alone.

## Mental model

If token impersonation is borrowing a badge you were legitimately issued, a kernel exploit is finding a door that was never supposed to open for anyone at your level — bugs, not borrowed trust.

## Deep dive

BYOVD deserves specific attention because it inverts the usual patching story: the organisation can be fully up to date on Microsoft's own kernel patches and still be exposed, because the attacker supplies a *different*, still-validly-signed driver from a third-party vendor that happens to contain a known, unpatched vulnerability. Because Windows driver-signing enforcement checks only whether a driver is signed by a trusted authority — not whether that specific driver is safe — a legitimately signed but buggy driver from an obscure hardware utility can be installed and then exploited, bypassing the entire signing-based trust model without forging anything. This is precisely why driver allowlisting (not just signature checking) and endpoint monitoring for unusual or newly-installed kernel drivers have become standard advanced defences, on top of ordinary patch management.
## Core concepts

- **Driver bugs are a major real-world source**: a vulnerable signed driver can be abused even by an attacker who can't load their own unsigned driver, because the vulnerable one is already trusted.
- **BYOVD (Bring Your Own Vulnerable Driver)** is a well-documented technique: an attacker installs a legitimately-signed but vulnerable third-party driver specifically to exploit it, sidestepping driver-signing protections entirely.
- **Patch cadence is the dominant real-world factor**, just as with Linux: most exploited Windows kernel bugs in the wild are patched vulnerabilities on unpatched systems.
- **Mitigations exist specifically for this class**: Kernel ASLR, Control Flow Guard, HVCI (hypervisor-protected code integrity), and driver-signing enforcement all aim to raise the cost of kernel exploitation.
- **This is distinct from token impersonation**: that technique abuses *legitimately granted* privileges; kernel exploits abuse *bugs*, and work even against an account with no interesting privileges at all.

## How it works

1. A bug is identified in the kernel or a kernel-mode driver (memory corruption, logic flaw, missing validation).
2. Microsoft (or the third-party vendor) patches it and assigns a CVE, often disclosed on Patch Tuesday.
3. Unpatched systems remain exploitable; in the BYOVD pattern, an attacker instead supplies their own already-known-vulnerable signed driver.
4. An attacker with local code execution checks the patch level and installed drivers against known local-privilege-escalation CVEs.
5. A verified, version-matched exploit (tested in a lab first) is used as a last-resort path to SYSTEM when misconfiguration-based routes aren't available.

## Worked example

On a disposable lab VM, run `systeminfo` (or `wmic qfe list`) to see installed patches, then compare the patch level against a public advisory describing which local-privilege-escalation CVEs that version remains exposed to — without running any exploit outside the disposable lab.

## Attack scenarios

An organisation that reliably patches the OS but allows users to install arbitrary third-party drivers remains exposed to BYOVD-style escalation even with a fully patched kernel, because the vulnerability is imported deliberately, not left unpatched.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Timely Patch Tuesday deployment, driver-signing enforcement plus an allowlist of approved drivers (to blunt BYOVD specifically), HVCI/Credential Guard where supported, and monitoring for unexpected driver loads.

## Whitebox: source to sink

```text
Conceptual pattern (illustrates the bug CLASS, not a working exploit):

A kernel-mode driver's IOCTL handler accepts a buffer pointer and
length directly from an unprivileged userspace caller and passes
them to a privileged memory-copy routine without validating that
the length is sane or that the pointer stays within the caller's
own address space — an untrusted "source" (userspace IOCTL input)
reaching a privileged "sink" (kernel-mode memory operation) with
no boundary check in between.
```

## Practise this (labs, in order)

1. Read a public write-up of a patched, disclosed Windows kernel or driver CVE (search a reputable vendor advisory or security blog) for the bug class, not a working exploit.
2. **TryHackMe**: Windows privilege-escalation rooms that cover kernel-level concepts: https://tryhackme.com/

## Chains

A phishing payload that lands as a standard domain user on a machine with an outdated, vulnerable signed driver installed (a BYOVD target) can escalate directly to SYSTEM, turning initial access into full host compromise without needing any additional credentials.

## Study real reports

**NVD** (https://nvd.nist.gov/) — search a recent Windows kernel-mode driver CVE and read the official advisory to see how these are disclosed and patched.

## Interview questions

1. Why does BYOVD succeed even with driver-signing enforcement enabled?
2. How does a kernel-exploit escalation differ from a token-impersonation one in what it requires?
3. Why are third-party drivers often a bigger attack surface than Microsoft's own kernel code?

## Revision questions

- Why does BYOVD work even with driver-signing enforcement turned on?
- Why are third-party drivers a meaningfully larger attack surface than Microsoft's own kernel code?
- How does a kernel-exploit escalation path differ fundamentally from a token-impersonation one?
