---
{
  "domain": "b9-privilege-escalation",
  "subject": "Linux",
  "title": "Linux kernel vulnerabilities",
  "difficulty": "advanced",
  "importance": "recommended",
  "tier": "full",
  "order": 266,
  "prerequisites": [],
  "subtopics": [],
  "alsoIn": [],
  "related": [
    "linux-privilege-escalation-concepts",
    "exploit-reliability"
  ],
  "written": true,
  "depth": "deep",
  "commands": [],
  "tools": [],
  "references": [
    {
      "title": "HackTricks: Linux privilege escalation",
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

The Linux kernel runs with full hardware access, so a bug in it can hand a local attacker the one thing a hardened userspace is supposed to prevent: root.

## Definition

Vulnerabilities in the Linux kernel itself — not in userspace programs — that let a local, unprivileged process gain root privileges or escape a container/sandbox boundary; common classes include use-after-free, race conditions in system calls, and privileged-feature bugs (like a flawed implementation of a namespace or capability check).

## Why it matters

Because the kernel underlies everything, a single kernel bug can affect huge numbers of systems across many distributions at once, and because it runs at the highest privilege level, a successful exploit usually means total compromise, not a partial one.

## Mental model

The kernel is the one piece of software every other process implicitly trusts completely; a bug there is less like a crack in one room's wall and more like a crack in the building's foundation that happens to run under every room at once.

## Deep dive

Kernel LPE vulnerabilities cluster into a few recurring bug classes worth recognising by name even without writing exploits for them: use-after-free bugs in a subsystem's memory management, where an object is freed but a dangling reference is still used; race conditions in system calls where two threads can manipulate shared kernel state in an unexpected order (TOCTOU-style, but inside the kernel); and privileged-feature bugs where a check that should gate a dangerous operation (such as entering a new user namespace, which Linux allows unprivileged processes to do for sandboxing reasons) is incorrectly implemented, letting code that's "supposed" to be contained escape. This last class is why user-namespace-related kernel CVEs show up so often: the feature's entire design intentionally grants partial elevated capability to unprivileged code, which makes any flaw in its boundary checking unusually dangerous.
## Core concepts

- **Local privilege escalation (LPE)**: the attacker already has some code execution and uses the kernel bug to become root.
- **Patch lag is the real-world attack surface**: most kernel LPEs that matter in practice are bugs that were already publicly disclosed and patched, but the target hadn't updated yet — not fresh zero-days.
- **Container/namespace escapes**: a subset of kernel bugs let code inside a container break out to the host, which matters enormously as containerised infrastructure has grown.
- **Exploit reliability varies wildly**: some kernel exploits are near-100% reliable, others can crash or hang the machine — which is why production use is cautious and lab verification first matters.
- **Hardening features exist specifically to blunt this class**: KASLR, SMEP/SMAP, and similar mitigations raise the bar for exploitation even when a bug exists.

## How it works

1. A bug is found in a kernel subsystem reachable from unprivileged userspace (a syscall, a driver, a namespace implementation).
2. A security researcher or vendor discloses and patches it, assigning a CVE.
3. Systems that haven't applied the kernel update remain vulnerable to local escalation.
4. An attacker with any local code execution identifies the exact kernel version and checks it against known, patched local-root CVEs.
5. If a known-reliable public exploit exists for that version, it's compiled and run as a last-resort escalation path, generally in a lab/CTF context first to verify reliability.

## Worked example

On a disposable lab VM, run `uname -r` to get the exact kernel version, then look up (in NVD or a vendor advisory) which local-privilege-escalation CVEs affect that specific version, without downloading or running any exploit against anything other than that disposable lab.

## Attack scenarios

An outdated kernel version on an otherwise well-configured server is frequently the single factor separating 'fully patched' from 'one public exploit away from root' — which is why kernel patch cadence is a core, not optional, hardening metric.

## Where to learn (free resources)

Linked references below, the labs in this workspace, and your own lab environment.

## Defences

Timely kernel patching (unattended-upgrades or an equivalent), minimising what's reachable from unprivileged users (restricting unprivileged user namespaces where not needed), and kernel hardening features (KASLR, SMEP/SMAP, seccomp).

## Whitebox: source to sink

```text
Conceptual pattern (illustrates the bug CLASS, not a working exploit):

A kernel syscall handler accepts a user-controlled size value and
uses it to index into or copy from a fixed-size kernel buffer
without re-validating that the size stays within bounds on every
code path — a missing bounds check between an untrusted "source"
(user-supplied syscall argument) and a privileged "sink" (kernel
memory operation), the same source-to-sink pattern seen in
userspace memory-corruption bugs, just running at the highest
privilege level instead of a sandboxed process.
```

## Practise this (labs, in order)

1. Read a public post-mortem write-up of a patched Linux kernel CVE (search for one on a reputable security-research blog) focusing on the bug class, not reproducing the exploit.
2. **TryHackMe**: rooms covering kernel exploitation concepts at a high level: https://tryhackme.com/

## Chains

A web application RCE that lands as an unprivileged service account on an unpatched kernel version can escalate straight to root via a known public kernel exploit — turning a contained web compromise into full host takeover in one additional step.

## Study real reports

**NVD** (https://nvd.nist.gov/) — search any recent Linux kernel CVE and read its official description and references to see how these bugs are documented and disclosed.

## Interview questions

1. Why is patch lag, not zero-days, the dominant real-world factor in kernel LPE exposure?
2. What makes user-namespace-related kernel bugs a recurring category?
3. Why is a kernel exploit treated as a last resort rather than a first move?

## Revision questions

- Why is a kernel exploit considered a 'last resort' relative to misconfiguration hunting?
- What's the practical difference between a container escape and a classic local privilege escalation?
- Why does patch lag matter more in practice than zero-day kernel bugs for most organisations?
