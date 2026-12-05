---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Digital forensics",
  "title": "Memory forensics",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 330,
  "prerequisites": [
    "virtual-memory"
  ],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "malware-dynamic-analysis",
    "process-injection-concepts",
    "evidence-collection"
  ],
  "written": true,
  "depth": "deep",
  "commands": [
    "volatility"
  ],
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
    },
    {
      "title": "TryHackMe: digital forensics and incident response rooms",
      "url": "https://tryhackme.com/",
      "kind": "tutorial"
    }
  ],
  "lastReviewed": "2026-12-05"
}
---
## In plain words

Memory forensics examines a RAM snapshot to find processes, network connections and injected code that never touch disk.

## Definition

Analysis of a memory image (via tools like Volatility) to recover running processes, loaded modules, network state, and artifacts of malware that lives only in memory.

## Why it matters

Fileless malware and process injection leave no file to find; memory is often the only place the evidence exists.

## Mental model

Think of RAM as a crime scene mid-event: every running process, open connection and decrypted secret is sitting there until the power goes off. A disk image shows you what was saved; a memory image shows you what was *happening*.

## Deep dive

Memory forensics works by walking the kernel's own data structures as laid out in RAM: the process list, the handle tables, the network connection tables, the loaded-module lists. Tools like Volatility reconstruct these structures from a raw memory image using symbols for the exact OS build. Two views matter: the "official" list (walking the live linked list the OS itself uses, `pslist`) and a raw scan of memory for structures matching a process (`psscan`). A process present in a `psscan` but missing from `pslist` was deliberately unlinked from the OS's own bookkeeping — a classic rootkit technique (DKOM, Direct Kernel Object Manipulation). Similarly, `malfind`-style plugins look for memory regions marked executable that have no corresponding file on disk, which is the signature of process injection or reflective loading. Network plugins reconstruct the connection table the same way, showing connections that may have already closed on disk-based tools but are still visible in the snapshot.

## Core concepts

- **Memory acquisition**.
- **Process and DLL lists**.
- **Network connections in memory**.
- **Injected/hidden code detection**.
- **Volatility plugins**.

## How it works

1. Acquire a memory image from a running or suspended system.
2. Load it into an analysis tool with the right OS profile.
3. Run plugins to list processes, connections, modules.
4. Flag anomalies (hidden processes, injected code).

## Worked example

On a lab VM, take a memory image and run Volatility's process-list and network-connection plugins against it; look for anything with no matching file on disk.

## Attack scenarios

A process that appears in a process list but was hidden from a live `ps`/Task Manager view is a strong compromise indicator.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Capture memory before powering off compromised systems, correlate with disk and network evidence.

## Whitebox: source to sink

```text
Conceptual, not exploit code — what the analysis tooling is checking for:

1. Walk the OS's own process list structure (EPROCESS chain on Windows).
2. Separately, scan all of physical memory for process-structure "fingerprints".
3. Compare the two lists: items in (2) but not (1) were hidden from normal enumeration.
4. For each process, walk its VAD (Virtual Address Descriptor) tree.
5. Flag any VAD region marked executable with no backing file — unexplained
   executable memory is the single strongest injection indicator.
```
This is the exact logic defenders rely on; it needs no "sink" in application code because the vulnerability class here is OS-level hiding, not injectable user input.

## Practise this (labs, in order)

1. [TryHackMe: memory forensics rooms](https://tryhackme.com/) — acquire and analyse a provided memory image with Volatility.
2. Practise the `pslist` vs `psscan` comparison on a deliberately-hidden-process sample image, if one is provided in a lab.

## Chains

A web RCE (from the web-security domain) that drops a process-injecting loader is invisible on disk; only a memory capture during incident response recovers the injected code and its network IOCs — chaining initial access, through fileless persistence, to memory forensics as the only recovery path.

## Study real reports

- **HackerOne Hacktivity**, search **"memory forensics"**, **"incident response"**: https://hackerone.com/hacktivity
- Public incident write-ups (vendor blogs linked from MITRE ATT&CK technique pages) often describe exactly which Volatility plugin surfaced the key finding.

## Interview questions

1. Why is RAM captured before disk during live response?
2. What does a process appearing in `psscan` but not `pslist` mean?
3. What is a VAD and why does an executable-but-unbacked region matter?
4. How would you corroborate a memory finding with network or disk evidence?

## Revision questions

- Why capture memory before power-off?
- What does a process with no file on disk suggest?
