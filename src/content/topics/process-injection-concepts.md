---
{
  "domain": "b12-digital-forensics-and-malware-analysis",
  "subject": "Malware analysis",
  "title": "Process injection concepts",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "compact",
  "order": 341,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "memory-forensics",
    "fileless-malware",
    "windows-privileges"
  ],
  "written": true,
  "depth": "deep",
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

Process injection runs malicious code inside the memory of a legitimate, trusted process to hide it.

## Definition

Techniques (DLL injection, process hollowing, reflective loading) that place and execute code within another process's address space rather than on disk as its own file.

## Why it matters

It defeats simple file-based detection and lets malware inherit a trusted process's permissions and reputation.

## Mental model

Process injection is wearing someone else's badge: the malicious code runs, but every log and permission check sees the trusted, legitimate process it's hiding inside.

## Deep dive

Classic DLL injection works by using OS APIs (conceptually: allocate memory in a target process, write a DLL path into it, then create a remote thread that calls `LoadLibrary` on that path) to force the target to load an attacker-chosen library — the injected code then runs with the target process's identity and permissions. Process hollowing is more invasive: a legitimate process is started in a suspended state, its original executable image is unmapped from memory, and a malicious image is written into the now-empty space before the process is resumed — so from the outside, Task Manager shows a perfectly normal process name backed entirely by attacker code. Reflective DLL loading goes a step further by implementing a library's own loading logic manually, entirely in memory, so the malicious code never has to call the OS's normal `LoadLibrary` function at all, evading detections that specifically watch for that API call. Each technique leaves a different, specific fingerprint for defenders: hollowing produces a process whose in-memory image doesn't match its on-disk file hash; classic DLL injection produces a loaded module not matching the process's own DLL search path; reflective loading produces executable memory regions with no backing module at all (exactly what memory-forensics `malfind`-style plugins look for).

## Core concepts

- **DLL injection**.
- **Process hollowing**.
- **Reflective DLL loading**.
- **Thread hijacking**.
- **Detecting injected memory regions**.

## How it works

1. Attacker gains code execution.
2. Code is written into a target process's memory.
3. Execution is redirected into the injected code.
4. The legitimate process now runs attacker code.

## Worked example

Read how process hollowing differs from simple DLL injection and write the sequence of API calls each involves, without writing working injector code.

## Attack scenarios

A process whose on-disk image doesn't match its in-memory code, or with memory regions marked executable that weren't loaded from a file, is suspicious.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

EDR behavioural detection of injection API call patterns, memory-region anomaly scanning.

## Whitebox: source to sink

```text
Conceptual API-level description, not working injector code:

classic_dll_injection(target_pid, dll_path):
    handle = OpenProcess(target_pid)
    remote_mem = VirtualAllocEx(handle, size=len(dll_path))
    WriteProcessMemory(handle, remote_mem, dll_path)
    CreateRemoteThread(handle, start_addr=LoadLibraryA, arg=remote_mem)

process_hollowing(legit_exe_path, malicious_image):
    pid = CreateProcess(legit_exe_path, suspended=True)
    UnmapViewOfSection(pid, original_image_base)
    WriteProcessMemory(pid, original_image_base, malicious_image)
    SetThreadContext(pid, new_entry_point)
    ResumeThread(pid)
```

## Practise this (labs, in order)

1. [TryHackMe: process injection concept rooms](https://tryhackme.com/) — read through guided conceptual walkthroughs rather than building a working injector.
2. Practise recognising the detection fingerprint: given a hypothetical process's on-disk hash and in-memory hash, explain what a mismatch means.

## Chains

Fileless malware (the sibling page) typically relies on process injection as its core technique: initial access via a malicious document spawns PowerShell, which injects into a trusted long-running process — leaving almost nothing on disk, and making memory forensics the only reliable way to find it after the fact.

## Study real reports

- **HackerOne Hacktivity**, search **"process injection"**, **"privilege escalation"**: https://hackerone.com/hacktivity
- MITRE ATT&CK's technique page for Process Injection (T1055) links real-world group usage and detections.

## Interview questions

1. How does process hollowing differ from classic DLL injection?
2. What memory fingerprint does reflective loading leave that classic injection doesn't?
3. Why does injected code inherit the host process's trust and permissions?
4. What's the first thing a memory-forensics plugin checks to spot hollowing?

## Revision questions

- Why does injected code evade file-based AV?
- What memory anomaly suggests process hollowing?
